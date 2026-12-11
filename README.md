# Zenerix — Design System & UI Architecture Guide

A complete reference describing the **Emerald Nocturne Editorial** design system, visual tokens, typography, GSAP + Lenis motion choreography, and component architecture used in the **Zenerix** Next.js application.

---

## 1. Design Philosophy & Aesthetic

- **Theme Style:** Studio-Noir Luxury Editorial paired with subtle cyberpunk-emerald illumination.
- **Core Mood:** Quiet dark negative space (`#070A09`), ultra-thin structural dividers (`8%` opacity), restrained monochrome contrast (`#E6FBF6` / `#8AA49E`), and selective luminous emerald highlights (`#06D6A0`) used purely for focus, status indicators, and key italic emphasis words.
- **Container & Rhythm:**
  - Max width: `max-w-[1440px]`
  - Horizontal padding: `px-6 sm:px-10 lg:px-16`
  - Section vertical rhythm: `py-16 md:py-24` separated by `1px` rules (`border-t border-[#E6FBF6]/10`).

---

## 2. Color Palette (`src/app/globals.css`)

| Role | CSS Variable / Token | Hex / RGBA | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Canvas** | `--bg` | `#070A09` | Global page background |
| **Deepest Canvas** | `--bg-darker` | `#040605` | Fullscreen preloader curtain |
| **Surface 1** | `--surface` | `#0E1513` | Cards, marquee bands, quote callouts |
| **Surface 2** | `--surface-2` | `#141E1B` | Secondary buttons, tag pills |
| **Surface 3** | `--surface-3` | `#1A2824` | Interactive hover surfaces |
| **Primary Ink** | `--text` | `#E6FBF6` | Headings & primary copy (Polar Mint) |
| **Pure Emphasis** | `--text-pure` | `#FFFFFF` | Strong inline highlights |
| **Secondary Ink** | `--muted` | `#8AA49E` | Supporting paragraphs & labels (Muted Sage) |
| **Primary Accent** | `--accent` | `#06D6A0` | Primary CTAs, italic emphasis, glowing dots |
| **Accent Hover** | `--accent-hover` | `#09D5A0` | Button hover states |
| **Deep Emerald** | `--accent-brunswick` | `#0C4137` | Ambient radial gradients & scrollbar |
| **Forest Emerald** | `--accent-forest` | `#0C745B` | Scrollbar hover & subtle tints |
| **Hairline Divider** | `--line` | `rgba(230, 251, 246, 0.08)` | Section borders & accordion dividers |
| **Emerald Border** | `--line-emerald` | `rgba(6, 214, 160, 0.2)` | Highlighted cards & pill badges |

### Ambient Canvas Lighting
The `body` uses two fixed ambient radial gradients over `#070A09`:
- Top-center emerald wash: `radial-gradient(ellipse 80% 50% at 50% -20%, rgba(12, 65, 55, 0.25), transparent)`
- Bottom-right subtle glow: `radial-gradient(ellipse 60% 40% at 90% 60%, rgba(6, 214, 160, 0.04), transparent)`

---

## 3. Typography System (`src/app/layout.jsx`)

- **Editorial Serif (`--font-serif`):** `Cormorant Garamond` (weights `300–500`, regular & italic)
  - Used for all `H1`, `H2`, `H3`, `H4`, marquee titles, pull-quotes, and stat counters.
  - Tight display tracking (`-0.02em`) and line-height (`1.1`, or `0.98` on Hero H1).
  - **Signature Pattern:** Each major heading pairs upright `#E6FBF6` text with an italic emerald accent word (`<em className="italic text-[#06D6A0]">...</em>`).
- **Geometric Sans (`--font-sans`):** `Inter` (weights `300–600`)
  - Body text weight `300` (`line-height: 1.6`).
  - Eyebrow badges & CTAs use `text-xs uppercase tracking-widest`.
- **Monospace Indices:** Used for accordion numbers (`01`–`05`), step pills, and counters.

---

## 4. Motion, Scroll & Micro-Interactions

### Smooth Scroll & Animation Sync (`ClientShell.jsx`)
- **Lenis Smooth Scrolling:** `duration: 1.2`, exponential easing `Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `autoRaf: false`.
- **GSAP + ScrollTrigger Ticker Sync:** Lenis scroll events call `ScrollTrigger.update`, and `gsap.ticker` drives `lenis.raf(time * 1000)` with `gsap.ticker.lagSmoothing(0)`.

### Custom Motion Components
1. **Preloader Curtain (`PageLoader.jsx`):** Fullscreen `#040605` overlay revealing brand mark scale + tracking animation (`0.3em -> 0.15em`) + pulsing emerald scanline (`loaderLine`), then sliding up (`yPercent: -100`, `power4.inOut`).
2. **Smart Auto-Hide Navbar (`Navbar.jsx`):** Fixed translucent header (`bg-[#070A09]/90 backdrop-blur-xl`), animates up off-screen when scrolling down past `200px` and glides back on scroll up. Links feature an animated `1px` glowing emerald underline.
3. **Interactive Custom Cursor (`CustomCursor.jsx`):** Disabled on coarse/touch pointers (`(pointer: coarse)`). Features an `8px` glowing dot (`mix-blend-mode: screen`) + a `44px` trailing ring (`0.15` lerp) that scales to `1.4x` on interactive links and expands into an `84px` glowing emerald ring (`play-state`) on `[data-cursor="play"]` elements.
4. **Hero Clip-Path Reveal & Particle Canvas (`Hero.jsx`):** Bottom-aligned `100svh` hero with `overflow-hidden` clip-path vertical text slides (`translateY(110%) -> 0`), blurred radial-masked background poster, and floating emerald canvas particles (respects `prefers-reduced-motion`).
5. **Scroll-Triggered Section Reveals:** GSAP `ScrollTrigger` entrances at `top 75%–85%` using `power3.out` easing and `0.08s–0.15s` card staggers.

---

## 5. Layout & Section Blueprint

| Section | File | Layout & Visual Pattern |
| :--- | :--- | :--- |
| **Hero** | `Hero.jsx` | `100svh` bottom-left aligned (`items-start justify-end`), pulsing emerald eyebrow pill, 2-line display serif H1, supporting copy, solid `#06D6A0` primary CTA + dark bordered secondary CTA, vertical right-edge scroll indicator. |
| **Marquee Divider** | `ReelBand.jsx` | Full-width `#0E1513` strip with `1px` top/bottom borders, continuous CSS `25s linear infinite` scroll of italic serif phrases separated by `6px` glowing `#06D6A0` dots. |
| **About / Introduction** | `AboutSection.jsx` | 2-column split: left editorial narrative + vertical emerald-bordered pull-quote (`border-l-2 border-[#06D6A0]`) + pill tags; right glowing bordered visual card (`shadow-[0_20px_50px_rgba(6,214,160,0.15)]`) with gradient bottom caption overlay. |
| **Services** | `ServicesSection.jsx` | Minimalist full-width accordion rows (`divide-y divide-[#E6FBF6]/10`) with monospace index (`01`–`05`), large serif title, circular `+` button rotating `45deg` into an emerald tint when open, and smooth collapsible description/details. |
| **Process** | `ProcessSection.jsx` | Horizontal multi-column card grid (`#0E1513`, `rounded-xl`) with circular emerald-ringed step badges (`01`–`05`) and `hover:-translate-y-1` elevation. |
| **Portfolio Showcase** | `WorkSection.jsx` & `WorkPage.jsx` | Category quick-jump bar + responsive `9:16` / `16:9` aspect-ratio video cards (`#0E1513`) with corner frosted format tags, hover emerald play circle overlay, and lightbox `VideoModal`. |
| **FAQ** | `FAQSection.jsx` | `12`-column asymmetric split (`5 cols` intro left + `7 cols` border-divided expandable accordion questions right). |
| **Contact Hub** | `ContactSection.jsx` | Centered glowing gradient banner card (`from-[#0C4137]/35 to-[#070A09]/80 border-[#06D6A0]/20`) followed by a `3`-column direct-connect card grid (`WhatsApp`, `Direct Email`, `Social Channels`) + fixed bottom-right `WhatsAppFloat` button. |
| **Footer** | `Footer.jsx` | Clean 4-column layout (`2 cols` brand summary, `1 col` navigation, `1 col` connect/email) with subtle copyright bottom bar. |

---

## 6. Tech Stack

- **Framework:** Next.js `15.3` (App Router + Turbopack) & React `19`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, inline CSS variables in `globals.css`)
- **Animations & Smooth Scroll:** `gsap` (`ScrollTrigger`) + `lenis`
- **Icons:** `lucide-react`
- **Linting:** `oxlint`

---

## 7. Reusable Design Prompt (Copy & Paste for Future Projects)

> Design a dark editorial agency website in Next.js + Tailwind CSS + GSAP + Lenis using an "Emerald Nocturne" aesthetic: primary obsidian-forest canvas `#070A09`, elevated card surfaces `#0E1513` and `#141E1B`, subtle 1px hairline borders `rgba(230,251,246,0.08)`, Polar Mint typography `#E6FBF6`, muted sage secondary copy `#8AA49E`, and luminous emerald `#06D6A0` reserved exclusively for glowing dots, primary CTAs, hover highlights, and italic serif emphasis words. Pair `Cormorant Garamond` (light/regular `300–400`, `-0.02em` tracking, italic `#06D6A0` accents) for display headings with `Inter` (`300–500`) for body text and monospace step numbers (`01`–`05`). Include a fullscreen curtain page loader, auto-hide blur navbar, custom dot-and-ring trailing cursor with play-state expansion, 100svh bottom-aligned hero with clip-path text reveal and subtle radial emerald particle backdrop, infinite italic marquee dividers, minimalist expandable service accordion rows, numbered horizontal process cards, an asymmetric 5/7 FAQ split, and a radial-glow contact banner above a 3-column direct connect grid. Synchronize Lenis smooth scroll cleanly with GSAP ScrollTrigger.
