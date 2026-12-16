"use client";

import React, { useEffect, useRef } from "react";

interface Vec2 {
  x: number;
  y: number;
}

interface SpineNode {
  x: number;
  y: number;
  angle: number;
}

interface LegSpec {
  pairIndex: number;
  side: -1 | 1;
  bodySegment: number;
  hipOffsetSide: number;
  restAngleOffset: number;
  restRadius: number;
  femurLen: number;
  tibiaLen: number;
  stepGroup: 0 | 1;
}

interface LegState {
  spec: LegSpec;
  foot: Vec2;
  stepStart: Vec2;
  stepTarget: Vec2;
  stepping: boolean;
  stepProgress: number;
  lift: number;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const SPINE_SEGMENT_LENGTHS = [
  11, // 0 -> 1: prosoma to mesosoma start
  9.5, // 1 -> 2
  9.0, // 2 -> 3
  8.5, // 3 -> 4
  8.0, // 4 -> 5
  7.5, // 5 -> 6: tail base
  7.5, // 6 -> 7
  7.2, // 7 -> 8
  6.8, // 8 -> 9
  6.4, // 9 -> 10
  6.0, // 10 -> 11: telson / stinger base
];

const TOTAL_SPINE_NODES = SPINE_SEGMENT_LENGTHS.length + 1;
const STANDOFF_BASE = 36;
const STANDOFF_HOVER = 46;
const STEP_THRESHOLD = 17;
const STEP_SPEED = 6.8;

/**
 * Normalizes any angle in radians into [-PI, PI].
 */
function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Smoothly blends angular values along shortest arc.
 */
function lerpAngle(current: number, target: number, factor: number): number {
  return current + normalizeAngle(target - current) * factor;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Analytical 2-bone Inverse Kinematics solver using the law of cosines.
 * Returns the intermediate joint position (knee / elbow) bending outward in `bendSign`.
 */
function solveTwoBoneIK(
  root: Vec2,
  target: Vec2,
  len1: number,
  len2: number,
  bendSign: -1 | 1
): { joint: Vec2; end: Vec2 } {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawDist = Math.hypot(dx, dy) || 0.0001;
  const maxReach = (len1 + len2) * 0.985;
  const minReach = Math.abs(len1 - len2) + 0.5;
  const dist = clamp(rawDist, minReach, maxReach);

  const baseAngle = Math.atan2(dy, dx);
  const cosAngle1 = clamp(
    (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist),
    -1,
    1
  );
  const offsetAngle = Math.acos(cosAngle1) * bendSign;
  const jointAngle = baseAngle + offsetAngle;

  const joint = {
    x: root.x + Math.cos(jointAngle) * len1,
    y: root.y + Math.sin(jointAngle) * len1,
  };

  const end =
    rawDist > maxReach
      ? {
          x: root.x + (dx / rawDist) * maxReach,
          y: root.y + (dy / rawDist) * maxReach,
        }
      : target;

  return { joint, end };
}

/**
 * Generates mirrored anatomical specifications for all 8 scorpion walking legs.
 */
function createLegSpecs(): LegSpec[] {
  const pairTemplates = [
    {
      pairIndex: 0,
      bodySegment: 1,
      hipOffsetSide: 6.5,
      restAngleOffset: 0.78,
      restRadius: 27,
      femurLen: 16,
      tibiaLen: 18,
    },
    {
      pairIndex: 1,
      bodySegment: 2,
      hipOffsetSide: 7.2,
      restAngleOffset: 1.32,
      restRadius: 31,
      femurLen: 18,
      tibiaLen: 20,
    },
    {
      pairIndex: 2,
      bodySegment: 3,
      hipOffsetSide: 6.8,
      restAngleOffset: 1.84,
      restRadius: 32,
      femurLen: 19,
      tibiaLen: 21,
    },
    {
      pairIndex: 3,
      bodySegment: 4,
      hipOffsetSide: 5.5,
      restAngleOffset: 2.34,
      restRadius: 33,
      femurLen: 20,
      tibiaLen: 23,
    },
  ];

  const specs: LegSpec[] = [];
  for (const tpl of pairTemplates) {
    for (const side of [-1, 1] as const) {
      specs.push({
        ...tpl,
        side,
        // Alternating tetrapod gait: opposite diagonal legs move in sync
        stepGroup: ((tpl.pairIndex + (side === 1 ? 1 : 0)) % 2) as 0 | 1,
      });
    }
  }
  return specs;
}

function getHipPosition(node: SpineNode, spec: LegSpec): Vec2 {
  const perpAngle = node.angle + (Math.PI / 2) * spec.side;
  return {
    x: node.x + Math.cos(perpAngle) * spec.hipOffsetSide,
    y: node.y + Math.sin(perpAngle) * spec.hipOffsetSide,
  };
}

function getIdealFootPosition(
  node: SpineNode,
  spec: LegSpec,
  velocity: Vec2
): Vec2 {
  const worldAngle = node.angle + spec.restAngleOffset * spec.side;
  return {
    x: node.x + Math.cos(worldAngle) * spec.restRadius + velocity.x * 0.08,
    y: node.y + Math.sin(worldAngle) * spec.restRadius + velocity.y * 0.08,
  };
}

export default function ScorpionCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer & interaction state
    const pointer: Vec2 = { x: viewW * 0.5, y: viewH * 0.5 };
    const prevHead: Vec2 = { x: viewW * 0.5 - STANDOFF_BASE, y: viewH * 0.5 };
    const headVel: Vec2 = { x: 0, y: 0 };
    const approachDir: Vec2 = { x: 1, y: 0 };

    let hasPointerEntered = false;
    let isPointerInside = false;
    let globalAlpha = 0;
    let isInteractiveHover = false;
    let hoverBlend = 0;
    let strikePulse = 0;
    let clickSnap = 0;
    let activeStepGroup: 0 | 1 = 0;
    let lastScrollY = window.scrollY;
    let isVisible = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;
    let rafId: number | null = null;

    const pulseRings: PulseRing[] = [];

    // Initialize spine behind center
    const spine: SpineNode[] = Array.from(
      { length: TOTAL_SPINE_NODES },
      (_, idx) => ({
        x: prevHead.x - idx * 8,
        y: prevHead.y,
        angle: 0,
      })
    );

    const legs: LegState[] = createLegSpecs().map((spec) => {
      const node = spine[spec.bodySegment];
      const foot = getIdealFootPosition(node, spec, headVel);
      return {
        spec,
        foot,
        stepStart: { ...foot },
        stepTarget: { ...foot },
        stepping: false,
        stepProgress: 0,
        lift: 0,
      };
    });

    const resetBodyAround = (x: number, y: number) => {
      const hx = x - STANDOFF_BASE;
      const hy = y;
      prevHead.x = hx;
      prevHead.y = hy;
      for (let i = 0; i < spine.length; i++) {
        spine[i].x = hx - i * 8;
        spine[i].y = hy;
        spine[i].angle = 0;
      }
      for (const leg of legs) {
        const foot = getIdealFootPosition(
          spine[leg.spec.bodySegment],
          leg.spec,
          { x: 0, y: 0 }
        );
        leg.foot = { ...foot };
        leg.stepStart = { ...foot };
        leg.stepTarget = { ...foot };
        leg.stepping = false;
        leg.lift = 0;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      isPointerInside = true;

      if (
        !hasPointerEntered ||
        (globalAlpha < 0.05 &&
          Math.hypot(e.clientX - prevHead.x, e.clientY - prevHead.y) > 200)
      ) {
        hasPointerEntered = true;
        resetBodyAround(e.clientX, e.clientY);
      }

      const target = e.target as HTMLElement | null;
      isInteractiveHover = Boolean(
        target?.closest('a, button, [role="button"], [data-cursor="play"]')
      );
    };

    const onMouseDown = (e: MouseEvent) => {
      if (!hasPointerEntered) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      strikePulse = 1;
      clickSnap = 1;
      pulseRings.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        alpha: 0.65,
      });
    };

    const onMouseLeave = () => {
      isPointerInside = false;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      lastTime = performance.now();
    };

    /**
     * Adjust grounded feet cleanly when page scrolls so legs remain planted relative to page content.
     */
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (Math.abs(deltaY) < 160) {
        for (const leg of legs) {
          leg.foot.y -= deltaY * 0.45;
          leg.stepStart.y -= deltaY * 0.45;
          leg.stepTarget.y -= deltaY * 0.45;
        }
      }
    };

    const drawBackgroundAura = (
      center: Vec2,
      intensity: number,
      alpha: number
    ) => {
      const grad = ctx.createRadialGradient(
        center.x,
        center.y,
        2,
        center.x,
        center.y,
        64
      );
      grad.addColorStop(0, `rgba(6, 214, 160, ${(0.12 + intensity * 0.08) * alpha})`);
      grad.addColorStop(0.55, `rgba(12, 116, 91, ${0.05 * alpha})`);
      grad.addColorStop(1, "rgba(6, 214, 160, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(center.x, center.y, 64, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawLeg = (leg: LegState, alpha: number) => {
      const node = spine[leg.spec.bodySegment];
      const hip = getHipPosition(node, leg.spec);
      const { joint, end } = solveTwoBoneIK(
        hip,
        leg.foot,
        leg.spec.femurLen,
        leg.spec.tibiaLen,
        leg.spec.side
      );

      const liftGlow = leg.lift * 0.45;
      const midX = joint.x + Math.cos(node.angle + leg.spec.side * 1.4) * (leg.lift * 4);
      const midY = joint.y + Math.sin(node.angle + leg.spec.side * 1.4) * (leg.lift * 4) - leg.lift * 4.5;

      // Dark obsidian core understroke for high legibility on bright or dark cards
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = `rgba(7, 10, 9, ${0.88 * alpha})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.lineTo(midX, midY);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();

      // Emerald biomechanical exoskeleton edge
      ctx.strokeStyle = `rgba(6, 214, 160, ${(0.45 + liftGlow) * alpha})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.lineTo(midX, midY);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();

      // Knee joint node & tarsus foot tip
      ctx.fillStyle = `rgba(230, 251, 246, ${(0.55 + liftGlow * 0.4) * alpha})`;
      ctx.beginPath();
      ctx.arc(midX, midY, 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(6, 214, 160, ${(0.75 + liftGlow * 0.25) * alpha})`;
      ctx.beginPath();
      ctx.arc(end.x, end.y, 1.3 + leg.lift * 0.5, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPedipalp = (
      head: SpineNode,
      side: -1 | 1,
      jawOpenAmount: number,
      hoverMix: number,
      alpha: number
    ) => {
      const shoulderAngle = head.angle + side * 0.95;
      const shoulder = {
        x: head.x + Math.cos(shoulderAngle) * 8.5,
        y: head.y + Math.sin(shoulderAngle) * 8.5,
      };

      const reach = 27 + hoverMix * 4 + strikePulse * 6;
      const spreadAngle = head.angle + side * (0.48 + jawOpenAmount * 0.14);
      const wristTarget = {
        x: head.x + Math.cos(spreadAngle) * reach,
        y: head.y + Math.sin(spreadAngle) * reach,
      };

      const { joint: elbow, end: wrist } = solveTwoBoneIK(
        shoulder,
        wristTarget,
        15.5,
        16.5,
        side
      );

      // Arm understroke & emerald contour
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = `rgba(7, 10, 9, ${0.9 * alpha})`;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(shoulder.x, shoulder.y);
      ctx.lineTo(elbow.x, elbow.y);
      ctx.lineTo(wrist.x, wrist.y);
      ctx.stroke();

      ctx.strokeStyle = `rgba(6, 214, 160, ${(0.62 + hoverMix * 0.25) * alpha})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(shoulder.x, shoulder.y);
      ctx.lineTo(elbow.x, elbow.y);
      ctx.lineTo(wrist.x, wrist.y);
      ctx.stroke();

      // Elbow joint jewel
      ctx.fillStyle = `rgba(230, 251, 246, ${0.72 * alpha})`;
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted Pincer Claw (Chela) pointing toward cursor
      const clawAim = Math.atan2(pointer.y - wrist.y, pointer.x - wrist.x);
      const clawLen = 13.5 + hoverMix * 1.8;
      const jawSpread = (0.34 + jawOpenAmount * 0.26) * (1 - clickSnap * 0.72);

      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(clawAim);

      // Outer armored finger
      ctx.fillStyle = `rgba(12, 30, 25, ${0.92 * alpha})`;
      ctx.strokeStyle = `rgba(6, 214, 160, ${(0.78 + hoverMix * 0.2) * alpha})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-1, 0);
      ctx.quadraticCurveTo(
        clawLen * 0.55,
        side * (4.2 + jawSpread * 4),
        clawLen,
        side * (1.2 + jawSpread * 4.5)
      );
      ctx.quadraticCurveTo(clawLen * 0.45, side * 1.4, 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner movable finger
      ctx.beginPath();
      ctx.moveTo(1, 0);
      ctx.quadraticCurveTo(
        clawLen * 0.52,
        -side * (2.6 + jawSpread * 5),
        clawLen * 0.92,
        -side * (0.4 + jawSpread * 5.2)
      );
      ctx.strokeStyle = `rgba(230, 251, 246, ${(0.65 + hoverMix * 0.25) * alpha})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      ctx.restore();
    };

    const drawCarapacePlate = (
      node: SpineNode,
      halfWidth: number,
      halfLength: number,
      index: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(node.x, node.y);
      ctx.rotate(node.angle);

      // Faceted hexagonal carapace plate
      ctx.beginPath();
      ctx.moveTo(halfLength, 0);
      ctx.lineTo(halfLength * 0.35, -halfWidth);
      ctx.lineTo(-halfLength * 0.65, -halfWidth * 0.85);
      ctx.lineTo(-halfLength, 0);
      ctx.lineTo(-halfLength * 0.65, halfWidth * 0.85);
      ctx.lineTo(halfLength * 0.35, halfWidth);
      ctx.closePath();

      const grad = ctx.createLinearGradient(-halfLength, -halfWidth, halfLength, halfWidth);
      grad.addColorStop(0, `rgba(7, 14, 12, ${0.95 * alpha})`);
      grad.addColorStop(0.55, `rgba(12, 65, 55, ${0.75 * alpha})`);
      grad.addColorStop(1, `rgba(15, 24, 21, ${0.95 * alpha})`);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = `rgba(6, 214, 160, ${(0.55 - index * 0.04) * alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Subtle dorsal crest line
      ctx.strokeStyle = `rgba(230, 251, 246, ${0.32 * alpha})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-halfLength * 0.48, 0);
      ctx.lineTo(halfLength * 0.48, 0);
      ctx.stroke();

      // Prosoma (head) dual emerald ocular nodes
      if (index === 0) {
        ctx.fillStyle = `rgba(6, 214, 160, ${0.95 * alpha})`;
        ctx.beginPath();
        ctx.arc(halfLength * 0.35, -2.5, 1.25, 0, Math.PI * 2);
        ctx.arc(halfLength * 0.35, 2.5, 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawTailAndStinger = (
      idleFactor: number,
      hoverMix: number,
      alpha: number
    ) => {
      const head = spine[0];
      const tailPoints: Vec2[] = [];

      // Blend tail segments forward/upward overhead when stalking or hovering/striking
      const archStrength = clamp(idleFactor * 0.82 + hoverMix * 0.35 + strikePulse * 0.45, 0.15, 1.25);

      for (let i = 5; i < TOTAL_SPINE_NODES; i++) {
        const raw = spine[i];
        const t = (i - 5) / (TOTAL_SPINE_NODES - 6); // 0 at base -> 1 at stinger

        // Overhead arc curves smoothly back up toward head direction so stinger hovers menacingly above prosoma
        const overheadTargetX =
          head.x +
          Math.cos(head.angle) * (t * 28 - 10 + strikePulse * 14);
        const overheadTargetY =
          head.y +
          Math.sin(head.angle) * (t * 28 - 10 + strikePulse * 14) -
          Math.sin(t * Math.PI) * 14 * archStrength;

        const blend = clamp(t * t * archStrength * 0.9, 0, 0.94);
        tailPoints.push({
          x: raw.x + (overheadTargetX - raw.x) * blend,
          y: raw.y + (overheadTargetY - raw.y) * blend,
        });
      }

      // Draw articulating tail segments cleanly
      for (let i = 0; i < tailPoints.length - 1; i++) {
        const a = tailPoints[i];
        const b = tailPoints[i + 1];
        const width = 5.4 - i * 0.55;

        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(7, 10, 9, ${0.92 * alpha})`;
        ctx.lineWidth = width + 2.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.strokeStyle = `rgba(6, 214, 160, ${(0.42 + i * 0.08) * alpha})`;
        ctx.lineWidth = Math.max(1.6, width * 0.42);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(230, 251, 246, ${0.72 * alpha})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // Curved Telson Bulb & Sharp Aculeus Stinger aiming toward cursor dot
      const tailEnd = tailPoints[tailPoints.length - 1];
      const stingerAngle = Math.atan2(
        pointer.y - tailEnd.y,
        pointer.x - tailEnd.x
      );
      const pulse = 0.72 + Math.sin(elapsed * 4.2) * 0.2 + strikePulse * 0.3;

      ctx.save();
      ctx.translate(tailEnd.x, tailEnd.y);
      ctx.rotate(stingerAngle);

      // Venom bulb
      ctx.fillStyle = `rgba(12, 65, 55, ${0.95 * alpha})`;
      ctx.strokeStyle = `rgba(6, 214, 160, ${0.9 * alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(2, 0, 5.2, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Curved needle tip
      ctx.fillStyle = `rgba(230, 251, 246, ${0.95 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(6, -1.3);
      ctx.quadraticCurveTo(12, -2.8, 15.5, 0.8);
      ctx.quadraticCurveTo(11, 0.2, 6, 1.5);
      ctx.closePath();
      ctx.fill();

      // Bioluminescent venom tip glow
      const tipGlow = ctx.createRadialGradient(15, 0.5, 0.5, 15, 0.5, 12);
      tipGlow.addColorStop(0, `rgba(6, 214, 160, ${0.9 * pulse * alpha})`);
      tipGlow.addColorStop(0.5, `rgba(6, 214, 160, ${0.28 * pulse * alpha})`);
      tipGlow.addColorStop(1, "rgba(6, 214, 160, 0)");
      ctx.fillStyle = tipGlow;
      ctx.beginPath();
      ctx.arc(15, 0.5, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible) {
        elapsed += dt;
        const targetAlpha = hasPointerEntered && isPointerInside ? 1 : 0;
        globalAlpha += (targetAlpha - globalAlpha) * Math.min(1, dt * 8);
        hoverBlend += ((isInteractiveHover ? 1 : 0) - hoverBlend) * Math.min(1, dt * 10);
        strikePulse = Math.max(0, strikePulse - dt * 3.4);
        clickSnap = Math.max(0, clickSnap - dt * 5.2);

        ctx.clearRect(0, 0, viewW, viewH);

        if (globalAlpha > 0.01) {
          const head = spine[0];
          const toPointerX = pointer.x - head.x;
          const toPointerY = pointer.y - head.y;
          const rawPointerDist = Math.hypot(toPointerX, toPointerY) || 0.001;

          if (rawPointerDist > 1.5) {
            approachDir.x = toPointerX / rawPointerDist;
            approachDir.y = toPointerY / rawPointerDist;
          }

          // Maintain a respectful standoff distance behind pointer so text/buttons remain crisp & readable
          const standoff =
            STANDOFF_BASE + hoverBlend * (STANDOFF_HOVER - STANDOFF_BASE) - strikePulse * 14;
          const desiredHeadX = pointer.x - approachDir.x * standoff;
          const desiredHeadY = pointer.y - approachDir.y * standoff;

          const followRate = Math.min(1, dt * 11.5);
          head.x += (desiredHeadX - head.x) * followRate;
          head.y += (desiredHeadY - head.y) * followRate;

          // Head smoothly faces exact cursor target dot
          const lookAngle = Math.atan2(pointer.y - head.y, pointer.x - head.x);
          head.angle = lerpAngle(head.angle, lookAngle, Math.min(1, dt * 16));

          if (dt > 0.0001) {
            const instVx = (head.x - prevHead.x) / dt;
            const instVy = (head.y - prevHead.y) / dt;
            headVel.x += (instVx - headVel.x) * Math.min(1, dt * 10);
            headVel.y += (instVy - headVel.y) * Math.min(1, dt * 10);
          }
          prevHead.x = head.x;
          prevHead.y = head.y;

          const speed = Math.hypot(headVel.x, headVel.y);
          const idleFactor = clamp(1 - speed / 220, 0, 1);

          // Follow-the-leader constrained inverse kinematics along the spine
          for (let i = 1; i < TOTAL_SPINE_NODES; i++) {
            const prev = spine[i - 1];
            const curr = spine[i];
            const segLen = SPINE_SEGMENT_LENGTHS[i - 1];
            const dx = curr.x - prev.x;
            const dy = curr.y - prev.y;
            const currentAngle = Math.atan2(dy, dx);

            // Subtle muscular sway while stalking
            const sway =
              Math.sin(elapsed * 5.2 - i * 0.55) * (speed > 20 ? 0.03 : 0.015);
            const constrainedAngle = lerpAngle(
              normalizeAngle(prev.angle + Math.PI),
              currentAngle + sway,
              0.42
            );

            curr.x = prev.x + Math.cos(constrainedAngle) * segLen;
            curr.y = prev.y + Math.sin(constrainedAngle) * segLen;
            curr.angle = normalizeAngle(constrainedAngle + Math.PI);
          }

          // Update 8 procedural IK walking legs with alternating tetrapod gait
          let groupSteppingCount = 0;
          for (const leg of legs) {
            if (leg.stepping && leg.spec.stepGroup === activeStepGroup) {
              groupSteppingCount++;
            }
          }

          if (groupSteppingCount === 0) {
            let needsStepInOtherGroup = false;
            const otherGroup = activeStepGroup === 0 ? 1 : 0;
            for (const leg of legs) {
              if (leg.spec.stepGroup !== otherGroup) continue;
              const ideal = getIdealFootPosition(
                spine[leg.spec.bodySegment],
                leg.spec,
                headVel
              );
              const err = Math.hypot(ideal.x - leg.foot.x, ideal.y - leg.foot.y);
              if (err > STEP_THRESHOLD) {
                needsStepInOtherGroup = true;
                break;
              }
            }
            if (needsStepInOtherGroup) {
              activeStepGroup = otherGroup;
            }
          }

          for (const leg of legs) {
            const ideal = getIdealFootPosition(
              spine[leg.spec.bodySegment],
              leg.spec,
              headVel
            );
            const distFromIdeal = Math.hypot(
              ideal.x - leg.foot.x,
              ideal.y - leg.foot.y
            );

            if (
              !leg.stepping &&
              (leg.spec.stepGroup === activeStepGroup ||
                distFromIdeal > STEP_THRESHOLD * 1.65) &&
              distFromIdeal > STEP_THRESHOLD
            ) {
              leg.stepping = true;
              leg.stepProgress = 0;
              leg.stepStart = { ...leg.foot };
              leg.stepTarget = {
                x: ideal.x + clamp(headVel.x * 0.045, -12, 12),
                y: ideal.y + clamp(headVel.y * 0.045, -12, 12),
              };
            }

            if (leg.stepping) {
              const speedBoost = clamp(1 + speed / 340, 1, 2.4);
              leg.stepProgress = Math.min(
                1,
                leg.stepProgress + dt * STEP_SPEED * speedBoost
              );
              const eased = easeOutCubic(leg.stepProgress);
              leg.foot.x =
                leg.stepStart.x + (leg.stepTarget.x - leg.stepStart.x) * eased;
              leg.foot.y =
                leg.stepStart.y + (leg.stepTarget.y - leg.stepStart.y) * eased;
              leg.lift = Math.sin(leg.stepProgress * Math.PI);

              if (leg.stepProgress >= 1) {
                leg.stepping = false;
                leg.lift = 0;
              }
            } else {
              leg.lift = 0;
            }
          }

          // Render click ripples at exact target point
          for (let i = pulseRings.length - 1; i >= 0; i--) {
            const ring = pulseRings[i];
            ring.radius += dt * 78;
            ring.alpha -= dt * 1.9;
            if (ring.alpha <= 0) {
              pulseRings.splice(i, 1);
              continue;
            }
            ctx.strokeStyle = `rgba(6, 214, 160, ${ring.alpha * globalAlpha})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
            ctx.stroke();
          }

          // 1. Subtle obsidian-emerald ambient aura beneath torso
          drawBackgroundAura(spine[1], hoverBlend, globalAlpha);

          // 2. Render all 8 articulated legs
          for (const leg of legs) {
            drawLeg(leg, globalAlpha);
          }

          // 3. Render 2 articulated front pedipalps (claws)
          const jawBreath = 0.35 + Math.sin(elapsed * 2.6) * 0.15 + hoverBlend * 0.45;
          drawPedipalp(head, -1, jawBreath, hoverBlend, globalAlpha);
          drawPedipalp(head, 1, jawBreath, hoverBlend, globalAlpha);

          // 4. Render segmented prosoma + mesosoma carapace back-to-front
          const plateDimensions: Array<[number, number]> = [
            [7.4, 7.6], // 0: head / prosoma
            [7.0, 5.4], // 1
            [6.4, 5.2], // 2
            [5.8, 5.0], // 3
            [5.0, 4.7], // 4
            [4.2, 4.4], // 5
          ];
          for (let i = plateDimensions.length - 1; i >= 0; i--) {
            const [w, l] = plateDimensions[i];
            drawCarapacePlate(spine[i], w, l, i, globalAlpha);
          }

          // 5. Render arching segmented metasoma tail + glowing stinger overhead
          drawTailAndStinger(idleFactor, hoverBlend, globalAlpha);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden md:block fixed inset-0 pointer-events-none z-[9997]"
      aria-hidden="true"
    />
  );
}
