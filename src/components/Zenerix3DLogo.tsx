"use client";

import React, { useEffect, useRef, useState } from "react";
import { ZENERIX_3D_PARTS, ZENERIX_3D_TEX } from "@/data/zenerix3dLogo";

const THREE_CDN =
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ThreeGlobal = Record<string, any>;

let threeLoadPromise: Promise<ThreeGlobal> | null = null;

function loadThree(): Promise<ThreeGlobal> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("SSR"));
  }
  const win = window as unknown as { THREE?: ThreeGlobal };
  if (win.THREE) {
    return Promise.resolve(win.THREE);
  }
  if (threeLoadPromise) {
    return threeLoadPromise;
  }

  threeLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${THREE_CDN}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => {
        if (win.THREE) resolve(win.THREE);
        else reject(new Error("Three.js missing after load"));
      });
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Three.js"))
      );
      return;
    }

    const script = document.createElement("script");
    script.src = THREE_CDN;
    script.async = true;
    script.onload = () => {
      if (win.THREE) resolve(win.THREE);
      else reject(new Error("Three.js missing after load"));
    };
    script.onerror = () => reject(new Error("Failed to load Three.js"));
    document.head.appendChild(script);
  });

  return threeLoadPromise;
}

interface Zenerix3DLogoProps {
  pointerRef: React.MutableRefObject<{ px: number; py: number }>;
}

export default function Zenerix3DLogo({ pointerRef }: Zenerix3DLogoProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let renderer: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let texture: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const disposables: Array<{ dispose: () => void }> = [];
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let handleResize: (() => void) | null = null;
    let handleVisibility: (() => void) | null = null;
    let handleContextLost: ((e: Event) => void) | null = null;

    loadThree()
      .then((THREE) => {
        if (cancelled || !mountRef.current) return;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const canvas: HTMLCanvasElement = renderer.domElement;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", "Zenerix 3D logo");
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        canvas.style.background = "transparent";

        handleContextLost = (e: Event) => {
          e.preventDefault();
          if (!cancelled) setWebglReady(false);
        };
        canvas.addEventListener("webglcontextlost", handleContextLost);

        container.replaceChildren(canvas);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(28, 1, 10, 20000);
        const group = new THREE.Group();
        scene.add(group);

        texture = new THREE.TextureLoader().load(ZENERIX_3D_TEX, () => {
          if (!cancelled) setWebglReady(true);
        });
        texture.repeat.set(1 / 1254, 1 / 1254);
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

        const faceMat = new THREE.MeshBasicMaterial({ map: texture });
        const sideMat = new THREE.MeshPhongMaterial({
          color: 0x0d8577,
          emissive: 0x02302a,
          specular: 0xaaffee,
          shininess: 70,
        });
        disposables.push(faceMat, sideMat);

        for (const { p, d } of ZENERIX_3D_PARTS) {
          const shape = new THREE.Shape(
            p.map((v) => new THREE.Vector2(v[0], v[1]))
          );
          const geo = new THREE.ExtrudeGeometry(shape, {
            depth: d,
            bevelThickness: 5,
            bevelSize: 2,
            bevelOffset: -2,
            bevelSegments: 2,
          });
          disposables.push(geo);
          const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
          mesh.position.set(-625, -619, -d / 2);
          group.add(mesh);
        }

        scene.add(new THREE.AmbientLight(0xffffff, 0.55));
        const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
        keyLight.position.set(-1, 1, 1);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x22ffd5, 0.7);
        rimLight.position.set(1, -0.4, 0.5);
        scene.add(rimLight);

        const updateSize = () => {
          if (!mountRef.current || !renderer) return;
          const w = mountRef.current.clientWidth;
          const h = mountRef.current.clientHeight;
          if (!w || !h) return;
          const t = Math.tan((14 * Math.PI) / 180);
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.position.z =
            Math.max(440 / t, 590 / (t * camera.aspect)) * 1.1 + 80;
          camera.updateProjectionMatrix();
        };

        handleResize = updateSize;
        window.addEventListener("resize", updateSize);
        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(updateSize);
          resizeObserver.observe(container);
        }
        updateSize();

        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        let isInView = true;
        const renderFrame = (time: number) => {
          if (cancelled || !renderer) return;
          const sway = reducedMotion ? -0.25 : Math.sin(time / 1400) * 0.35;
          const { px, py } = pointerRef.current;
          group.rotation.y += (sway + px * 0.7 - group.rotation.y) * 0.06;
          group.rotation.x += (py * 0.4 - group.rotation.x) * 0.06;
          renderer.render(scene, camera);
        };

        const syncLoop = () => {
          if (!renderer || cancelled) return;
          const active = isInView && !document.hidden;
          renderer.setAnimationLoop(active ? renderFrame : null);
        };

        handleVisibility = syncLoop;
        document.addEventListener("visibilitychange", syncLoop);

        if (typeof IntersectionObserver !== "undefined") {
          intersectionObserver = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) {
                isInView = entry.isIntersecting;
                syncLoop();
              }
            },
            { threshold: 0.05 }
          );
          intersectionObserver.observe(container);
        }

        syncLoop();
      })
      .catch(() => {
        if (!cancelled) setWebglReady(false);
      });

    return () => {
      cancelled = true;
      if (handleResize) window.removeEventListener("resize", handleResize);
      if (handleVisibility)
        document.removeEventListener("visibilitychange", handleVisibility);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (renderer) {
        if (handleContextLost) {
          renderer.domElement?.removeEventListener(
            "webglcontextlost",
            handleContextLost
          );
        }
        renderer.setAnimationLoop(null);
        renderer.dispose();
      }
      if (texture) texture.dispose();
      for (const item of disposables) item.dispose();
      container.replaceChildren();
    };
  }, [pointerRef]);

  return (
    <div className="zenerix-3d-wrap relative w-full h-full">
      {/* Transparent RGBA fallback while WebGL initializes or if WebGL is unavailable */}
      <img
        src="/brand/logo-full.png"
        alt={webglReady ? "" : "Zenerix"}
        aria-hidden={webglReady || undefined}
        className={`absolute inset-0 w-full h-full object-contain pointer-events-none select-none transition-opacity duration-500 drop-shadow-[0_0_28px_rgba(6,214,160,0.22)] ${
          webglReady ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={mountRef}
        className={`relative z-10 w-full h-full pointer-events-none select-none transition-opacity duration-500 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
