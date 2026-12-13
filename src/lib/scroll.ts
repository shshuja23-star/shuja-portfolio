import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const SECTION_IDS = ["hero", "about", "skills", "projects", "contact"] as const;
export const PROJECTS_INDEX = SECTION_IDS.indexOf("projects");

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/**
 * Shared, mutable scroll data. The 3D scene reads it every frame, so it is a
 * plain object (not React state) to avoid re-rendering on every scroll event.
 *  t    - continuous section index (0 = hero ... 4 = contact), blended while the next section scrolls in
 *  pp   - progress through the pinned projects section (0..1)
 *  exit - progress of the projects -> contact transition (0..1)
 */
export const scrollState = {
  y: 0,
  vh: 1,
  tops: [0, 0, 0, 0, 0] as number[],
  heights: [0, 0, 0, 0, 0] as number[],
  t: 0,
  pp: 0,
  exit: 0,
};

export function measure() {
  scrollState.vh = window.innerHeight;
  SECTION_IDS.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollState.tops[i] = el.getBoundingClientRect().top + window.scrollY;
    scrollState.heights[i] = el.offsetHeight;
  });
  update(window.scrollY);
}

export function update(y: number) {
  const s = scrollState;
  s.y = y;
  let t = 0;
  for (let i = 0; i < SECTION_IDS.length - 1; i++) {
    // the next section's top edge travels from the bottom to the top of the viewport
    const b = clamp(1 - (s.tops[i + 1] - y) / s.vh);
    t += b;
    if (i === PROJECTS_INDEX) s.exit = b;
  }
  s.t = t;
  const span = Math.max(1, s.heights[PROJECTS_INDEX] - s.vh);
  s.pp = clamp((y - s.tops[PROJECTS_INDEX]) / span);
}

let lenis: Lenis | null = null;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** Start smooth scrolling + scroll tracking. Returns a cleanup function. */
export function initScroll({ smooth }: { smooth: boolean }) {
  const onScroll = () => update(window.scrollY);
  window.addEventListener("scroll", onScroll, { passive: true });

  const ro = new ResizeObserver(() => {
    measure();
    ScrollTrigger.refresh();
  });
  ro.observe(document.body);
  window.addEventListener("resize", measure);
  measure();
  document.fonts?.ready.then(() => {
    measure();
    ScrollTrigger.refresh();
  });

  let tick: ((time: number) => void) | null = null;
  if (smooth) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", measure);
    ro.disconnect();
    if (tick) gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Distance between project cards in the 3D tunnel. */
export const CARD_GAP = 10;

/**
 * Turns raw progress through the projects section into a continuous card index
 * (0..n-1) that "dwells" on each card before flying to the next.
 */
export function projectIndex(pp: number, n: number) {
  if (n <= 1) return 0;
  const p = clamp(pp) * (n - 1);
  const i = Math.min(n - 2, Math.floor(p));
  const f = p - i;
  const s = clamp((f - 0.2) / 0.6);
  return i + s * s * (3 - 2 * s);
}
