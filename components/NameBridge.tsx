"use client";

import { useEffect, useRef } from "react";

// A name drawn as a suspension bridge. The tops of the letters follow the
// cable, so they stand tall at the towers and shrink towards mid-span.
type Span = {
  text: string;
  width: number;
  height: number;
  // The letters run from `left` to `width - left`.
  left: number;
  // Heights of the letter tops at the towers and at mid-span, and the deck.
  towerTop: number;
  midTop: number;
  deck: number;
  stem: number;
  bar: number;
  gap: number;
};

const WIDE: Span = {
  text: "MAHESH NANAVARE",
  width: 1600,
  height: 540,
  left: 130,
  towerTop: 34,
  midTop: 350,
  deck: 524,
  stem: 27,
  bar: 25,
  gap: 13,
};

// Phones get a bridge for each name, one above the other.
const NARROW: Span[] = ["MAHESH", "NANAVARE"].map((text) => ({
  text,
  width: 390,
  height: 250,
  left: 34,
  towerTop: 18,
  midTop: 132,
  deck: 242,
  stem: text.length > 6 ? 12 : 15,
  bar: text.length > 6 ? 11 : 13,
  gap: 7,
}));

// How the cable moves: STIFFNESS pulls each point to its target, COUPLING
// pulls it towards its neighbours, and DAMPING is low enough to wobble.
const NODES = 61;
const STIFFNESS = 170;
const COUPLING = 700;
const DAMPING = 7;
const STEP = 1 / 120;
// The most a letter can be pressed down, and how wide the dip is, as shares
// of the letter's height and of the span.
const MAX_PRESS = 0.6;
const DIP_WIDTH = 0.11;

type Point = [x: number, y: number];

function restTop(span: Span, x: number) {
  const mid = span.width / 2;
  return span.midTop - (span.midTop - span.towerTop) * ((x - mid) / (mid - span.left)) ** 2;
}

// The letter tops, with the cable pressed down by `dips` (one per node).
function topAt(span: Span, dips: number[] | null, x: number) {
  const rest = restTop(span, x);
  if (!dips) return rest;
  const at = ((x - span.left) / (span.width - 2 * span.left)) * (NODES - 1);
  const i = Math.min(NODES - 2, Math.max(0, Math.floor(at)));
  return rest + dips[i] + (dips[i + 1] - dips[i]) * (at - i);
}

// Overlapping pieces only merge if they're all wound the same way.
function polygon(points: Point[]) {
  let area = 0;
  points.forEach(([x, y], i) => {
    const [nextX, nextY] = points[(i + 1) % points.length];
    area += x * nextY - nextX * y;
  });
  const wound = area < 0 ? [...points].reverse() : points;
  return `M${wound.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
}

// The letters are drawn rather than set in a font, so that stretching one
// keeps its strokes the same thickness.
function letterPath(letter: string, x0: number, w: number, span: Span, dips: number[] | null) {
  const { stem: s, bar: b, deck } = span;
  // A point `x` across the letter and `f` of the way from its top to the deck.
  const at = (x: number, f: number, offset = 0): Point => {
    const top = topAt(span, dips, x0 + x);
    return [x0 + x, top + (deck - top) * f + offset];
  };
  const upright = (x: number, from = 0, to = 1) =>
    polygon([at(x, from), at(x + s, from), at(x + s, to), at(x, to)]);
  // f 0 hangs the bar from the top, 1 stands it on the deck
  const cross = (f: number, from = 0, to = w) =>
    polygon([at(from, f, -b * f), at(to, f, -b * f), at(to, f, b * (1 - f)), at(from, f, b * (1 - f))]);
  const right = w - s;
  const mid = w / 2;

  switch (letter) {
    case "M":
      return [
        upright(0),
        upright(right),
        polygon([at(0, 0), at(s, 0), at(mid, 0.5), at(mid, 0.5, s * 2.4)]),
        polygon([at(right, 0), at(w, 0), at(mid, 0.5, s * 2.4), at(mid, 0.5)]),
      ].join("");
    case "A": {
      const lean = w * 0.16;
      return [
        polygon([at(lean, 0), at(lean + s, 0), at(s, 1), at(0, 1)]),
        polygon([at(right - lean, 0), at(w - lean, 0), at(w, 1), at(right, 1)]),
        cross(0, lean, w - lean),
        cross(0.62, s * 0.7, w - s * 0.7),
      ].join("");
    }
    case "H":
      return upright(0) + upright(right) + cross(0.5);
    case "E":
      return upright(0) + cross(0) + cross(0.5, 0, w * 0.88) + cross(1);
    case "S":
      return cross(0) + upright(0, 0, 0.5) + cross(0.5) + upright(right, 0.5, 1) + cross(1);
    case "N":
      return (
        upright(0) + upright(right) + polygon([at(0, 0), at(s, 0), at(w, 1), at(right, 1)])
      );
    case "V":
      return [
        polygon([at(0, 0), at(s, 0), at(mid + s / 2, 1), at(mid - s / 2, 1)]),
        polygon([at(right, 0), at(w, 0), at(mid + s / 2, 1), at(mid - s / 2, 1)]),
      ].join("");
    case "R":
      return [
        upright(0),
        cross(0),
        upright(right, 0, 0.5),
        cross(0.5),
        polygon([at(mid - s / 2, 0.5), at(mid + s / 2, 0.5), at(w, 1), at(right, 1)]),
      ].join("");
    default:
      return "";
  }
}

function placeLetters(span: Span) {
  const share = (letter: string) => (letter === "M" ? 1.35 : letter === " " ? 0.35 : 1);
  const letters = [...span.text];
  const shares = letters.reduce((sum, letter) => sum + share(letter), 0);
  const unit = (span.width - 2 * span.left - span.gap * (letters.length - 1)) / shares;
  let x = span.left;
  return letters
    .map((letter) => {
      const placed = { letter, x, w: share(letter) * unit };
      x += placed.w + span.gap;
      return placed;
    })
    .filter(({ letter }) => letter !== " ");
}

// Over the letters, then down past each tower to the ends of the deck.
function cablePath(span: Span, dips: number[] | null) {
  const lift = span.gap;
  const reach = span.width * 0.2;
  const points: Point[] = [[span.left - reach, span.deck]];
  for (let i = 0; i < NODES; i++) {
    const x = span.left + ((span.width - 2 * span.left) * i) / (NODES - 1);
    points.push([x, topAt(span, dips, x) - lift]);
  }
  points.push([span.width - span.left + reach, span.deck]);
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
}

// Pressing on the letters pushes the cable down under the pointer, and it
// springs back when let go. It only runs while something is moving.
function BridgeSpan({ span, className }: { span: Span; className: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const letters = placeLetters(span);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const placed = placeLetters(span);
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>(".bridge-letter"));
    const cable = svg.querySelector<SVGPathElement>(".bridge-cable");
    const dips = new Array<number>(NODES).fill(0);
    const speeds = new Array<number>(NODES).fill(0);
    const targets = new Array<number>(NODES).fill(0);
    let raf = 0;
    let last = 0;

    const aim = (pointer: Point | null) => {
      const length = span.width - 2 * span.left;
      const x = pointer && Math.min(span.width - span.left, Math.max(span.left, pointer[0]));
      const rest = x === null ? 0 : restTop(span, x);
      const depth = pointer
        ? Math.min((span.deck - rest) * MAX_PRESS, Math.max(0, pointer[1] - rest))
        : 0;
      for (let i = 0; i < NODES; i++) {
        const away = span.left + (length * i) / (NODES - 1) - (x ?? 0);
        // The towers don't move, so the dip fades out towards them
        const hold = 1 - ((2 * i) / (NODES - 1) - 1) ** 6;
        targets[i] = depth && hold * depth * Math.exp(-((away / (length * DIP_WIDTH)) ** 2));
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      let left = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (; left > 0; left -= STEP) {
        for (let i = 1; i < NODES - 1; i++) {
          const before = dips[i - 1];
          const after = dips[i + 1];
          speeds[i] +=
            STEP *
            (STIFFNESS * (targets[i] - dips[i]) +
              COUPLING * (before + after - 2 * dips[i]) -
              DAMPING * speeds[i]);
        }
        for (let i = 1; i < NODES - 1; i++) dips[i] += STEP * speeds[i];
      }
      placed.forEach(({ letter, x, w }, i) =>
        paths[i]?.setAttribute("d", letterPath(letter, x, w, span, dips)),
      );
      cable?.setAttribute("d", cablePath(span, dips));

      const moving = speeds.some((speed, i) => Math.abs(speed) > 0.5 || Math.abs(targets[i] - dips[i]) > 4);
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      aim([x, y]);
    };
    const onLeave = () => aim(null);

    svg.addEventListener("pointerdown", onMove);
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);
    svg.addEventListener("pointercancel", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      svg.removeEventListener("pointerdown", onMove);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
      svg.removeEventListener("pointercancel", onLeave);
    };
  }, [span]);

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox={`0 0 ${span.width} ${span.height}`}
      className={`overflow-visible ${className}`}
    >
      {letters.map(({ letter, x, w }, i) => (
        <path
          key={i}
          d={letterPath(letter, x, w, span, null)}
          className="bridge-letter"
          style={{
            transformOrigin: `0 ${span.deck}px`,
            // Built from both towers in towards the middle
            animationDelay: `${100 + 60 * Math.min(i, letters.length - 1 - i)}ms`,
          }}
        />
      ))}
      <path d={cablePath(span, null)} pathLength={1} className="bridge-cable" strokeWidth={span.gap * 0.45} />
      {/* The deck runs off both sides of the screen */}
      <path
        d={`M${-span.width} ${span.deck}H${span.width * 2}`}
        className="bridge-deck"
        strokeWidth={span.gap * 0.6}
      />
    </svg>
  );
}

export default function NameBridge() {
  return (
    <span className="name-bridge block">
      <BridgeSpan span={WIDE} className="mx-auto hidden max-h-[62svh] w-full md:block" />
      <span className="grid gap-10 md:hidden">
        {NARROW.map((span) => (
          <BridgeSpan key={span.text} span={span} className="w-full" />
        ))}
      </span>
    </span>
  );
}
