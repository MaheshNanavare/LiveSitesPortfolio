"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 1200;

// A number that counts up from 0 the first time it scrolls into view. The
// HTML always holds the final value, so it's right without JS or with
// reduced motion. Frames are written straight to the node, because
// re-rendering for each one would gain nothing.
export default function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
          el.textContent = String(Math.round(value * (1 - (1 - t) ** 3)));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        step(start);
      },
      // Matches StickyStack's reveal, so the count starts as the number fades in.
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
