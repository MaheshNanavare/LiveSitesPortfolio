"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The bridge starts once the sections it's behind have risen this far up the
// screen (a fraction of the screen height from the top).
const BUILD_FROM = 0.75;
// A followed anchor link can land a fraction of a pixel short of the header.
const ANCHOR_SLACK_PX = 2;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const round = (n: number) => Math.round(n * 1000) / 1000;

// The tilt (see ScrollEffects below). Returns a clean-up.
function startTilt(root: HTMLElement) {
  const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
  let tilting: HTMLElement | null = null;
  let pointer: PointerEvent | null = null;
  let raf = 0;

  const update = () => {
    raf = 0;
    const target = pointer?.target instanceof Element ? pointer.target : null;
    const tilt = (target && tilts.find((el) => el.parentElement?.contains(target))) ?? null;
    const area = tilt?.parentElement?.getBoundingClientRect();

    if (tilting !== tilt) tilting?.removeAttribute("data-tilting");
    tilting = tilt;
    if (!pointer || !tilt || !area) return;

    const max = Number(tilt.dataset.tilt);
    // -1 to 1 from one edge of the element to the other. Its size comes from
    // offsetWidth, which ignores the tilt, and its middle from the hover area.
    const across = (pointer.clientX - area.left - area.width / 2) / tilt.offsetWidth;
    const down = (pointer.clientY - area.top - area.height / 2) / tilt.offsetHeight;
    const x = clamp(across + 0.5) * 2 - 1;
    const y = clamp(down + 0.5) * 2 - 1;
    tilt.style.setProperty("--tx", `${round(-y * max)}deg`);
    tilt.style.setProperty("--ty", `${round(x * max)}deg`);
    tilt.setAttribute("data-tilting", "");
  };

  const onPointer = (event: PointerEvent) => {
    pointer = event.type === "pointerleave" ? null : event;
    if (!raf) raf = requestAnimationFrame(update);
  };
  root.addEventListener("pointermove", onPointer);
  root.addEventListener("pointerleave", onPointer);

  return () => {
    cancelAnimationFrame(raf);
    root.removeEventListener("pointermove", onPointer);
    root.removeEventListener("pointerleave", onPointer);
    tilting?.removeAttribute("data-tilting");
  };
}

// The homepage's scroll and pointer effects.
//
// The element marked data-build (BridgeBackdrop, as tall as the sections in
// front of it) gets --build, from 0 as it arrives to 1 when its end is on
// screen, which draws the bridge.
//
// On <html> it sets --page-progress (0 to 1 down the page) and data-section
// (the id of the last <section id> to reach the header), which style the
// header, and --nav-height.
//
// With a mouse, elements marked data-tilt get --tx/--ty and data-tilting,
// which lean them up to that many degrees. The parent of a data-tilt element
// is its hover area, because the parent stays still while the element moves.
//
// Without JS, or with reduced motion, the bridge is simply there, finished.
export default function ScrollEffects({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const html = document.documentElement;
    const nav = document.querySelector("header");
    const built = root.querySelector<HTMLElement>("[data-build]");
    const sections = Array.from(root.querySelectorAll<HTMLElement>("section[id]"));
    let raf = 0;

    const render = () => {
      raf = 0;
      // Read every position before writing any styles.
      const vh = window.innerHeight;
      const navHeight = nav?.offsetHeight ?? 0;
      const rect = built?.getBoundingClientRect();
      const progress = clamp(window.scrollY / Math.max(1, html.scrollHeight - vh));
      const section = sections.findLast(
        (el) => el.getBoundingClientRect().top <= navHeight + ANCHOR_SLACK_PX,
      )?.id;

      html.style.setProperty("--nav-height", `${navHeight}px`);
      html.style.setProperty("--page-progress", String(round(progress)));
      if (section) html.dataset.section = section;
      else delete html.dataset.section;
      if (built && rect) {
        const travel = Math.max(1, rect.height - vh * (1 - BUILD_FROM));
        const build = clamp((vh * BUILD_FROM - rect.top) / travel);
        built.style.setProperty("--build", String(round(build)));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    render();
    root.classList.add("motion");

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(root);
    if (nav) resizeObserver.observe(nav);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });

    const stopTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ? startTilt(root)
      : undefined;

    return () => {
      stopTilt?.();
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      html.style.removeProperty("--nav-height");
      html.style.removeProperty("--page-progress");
      delete html.dataset.section;
      built?.style.removeProperty("--build");
    };
  }, []);

  return (
    <div ref={ref} className="scroll-effects">
      {children}
    </div>
  );
}
