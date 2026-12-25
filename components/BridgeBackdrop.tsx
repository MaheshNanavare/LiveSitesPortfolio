import type { CSSProperties } from "react";

// The drawing's own units: a 1600×760 elevation of the Clifton Suspension
// Bridge, deck at DECK, towers at TOWER and its mirror image.
const WIDTH = 1600;
const MID = WIDTH / 2;
const TOWER = 330;
const SADDLE = 200;
const DECK = 470;
const GIRDER = 482;
const SAG = 446;
const CHAIN_GAP = 10;
const HANGER_GAP = 23.5;
const ANCHOR = { x: 24, y: 452 };
// Hangers shorter than this would only be a dot where the chain meets the deck.
const MIN_HANGER = 8;

// When a line is drawn, as a share of the way through the case studies:
// it starts at `from` and takes `len`. See .bridge-line in globals.css.
const draw = (from: number, len: number) =>
  ({ "--from": from.toFixed(3), "--len": len.toFixed(3) }) as CSSProperties;

function Line({
  d,
  from,
  len,
  className = "",
}: {
  d: string;
  from: number;
  len: number;
  className?: string;
}) {
  return <path d={d} pathLength={1} style={draw(from, len)} className={`bridge-line ${className}`} />;
}

// The chain between the towers is a parabola, and the one from a tower down
// to its anchorage is straight. Both give the height of the lower chain.
const spanChain = (x: number) => SAG - (SAG - SADDLE) * ((x - MID) / (MID - TOWER)) ** 2 + CHAIN_GAP;
const landChain = (x: number) =>
  ANCHOR.y + ((SADDLE - ANCHOR.y) * (x - ANCHOR.x)) / (TOWER - ANCHOR.x) + CHAIN_GAP;

function hangers(step: number, chain: (x: number) => number, from: number, spread: number, reach: number) {
  const lines = [];
  for (let x = TOWER + step; step > 0 ? x < MID : x > ANCHOR.x; x += step) {
    const top = chain(x);
    if (DECK - top < MIN_HANGER) continue;
    lines.push(
      <Line
        key={x}
        d={`M${x} ${top.toFixed(1)}V${DECK}`}
        from={from + (spread * Math.abs(x - TOWER)) / reach}
        len={0.05}
      />,
    );
  }
  return lines;
}

// Everything the two sides share, drawn for the left side: the tower from
// its base up, then the chains out from its top, the hangers down from the
// chains (nearest the tower first), and last the deck out to mid-span.
function Side({ mirrored = false }: { mirrored?: boolean }) {
  const quarter = (TOWER + MID) / 2;

  return (
    <g transform={mirrored ? `translate(${WIDTH} 0) scale(-1 1)` : undefined}>
      <Line d={`M${TOWER - 44} ${DECK}L${TOWER - 32} 214`} from={0.04} len={0.3} />
      <Line d={`M${TOWER + 44} ${DECK}L${TOWER + 32} 214`} from={0.04} len={0.3} />
      <Line d={`M${TOWER - 17} ${DECK}V410a17 17 0 0 1 34 0V${DECK}`} from={0.14} len={0.12} />
      <Line d={`M${TOWER - 9} 340v-40a9 9 0 0 1 18 0v40z`} from={0.22} len={0.1} />
      <Line d={`M${TOWER - 39} 366h78`} from={0.2} len={0.04} />
      <Line d={`M${TOWER - 40} 214V${SADDLE}h80v14z`} from={0.32} len={0.06} />

      <Line
        d={`M${TOWER} ${SADDLE}L${ANCHOR.x} ${ANCHOR.y}`}
        from={0.36}
        len={0.2}
        className="bridge-chain"
      />
      <Line
        d={`M${TOWER} ${SADDLE + CHAIN_GAP}L${ANCHOR.x} ${ANCHOR.y + CHAIN_GAP}`}
        from={0.39}
        len={0.2}
        className="bridge-chain"
      />
      <Line
        d={`M${TOWER} ${SADDLE}Q${quarter} ${SAG} ${MID} ${SAG}`}
        from={0.38}
        len={0.24}
        className="bridge-chain"
      />
      <Line
        d={`M${TOWER} ${SADDLE + CHAIN_GAP}Q${quarter} ${SAG + CHAIN_GAP} ${MID} ${SAG + CHAIN_GAP}`}
        from={0.41}
        len={0.24}
        className="bridge-chain"
      />

      {hangers(-HANGER_GAP, landChain, 0.58, 0.12, TOWER - ANCHOR.x)}
      {hangers(HANGER_GAP, spanChain, 0.6, 0.2, MID - TOWER)}

      <Line d={`M0 ${DECK}H${MID}`} from={0.78} len={0.22} className="bridge-chain" />
      <Line d={`M0 ${GIRDER}H${MID}`} from={0.8} len={0.2} />
    </g>
  );
}

// The fixed background behind the case studies: a line drawing in a frame
// that sticks to the viewport while the case studies scroll over it. The
// gorge is there from the start and the bridge is drawn across it as the
// panel's --scene (set by StickyStack) moves from the first case study to
// the last, so scrolling through the projects builds the bridge. Every line
// follows that one number, so there are no steps between stages.
export default function BridgeBackdrop({ scenes }: { scenes: number }) {
  // --scene reaches scenes - 1 at the last case study. With only one there's
  // nothing to scroll through, so the bridge is shown built.
  const build = scenes > 1 ? `calc(var(--scene, 0) / ${scenes - 1})` : "1";
  const style = { "--build": build } as CSSProperties;

  return (
    <div aria-hidden className="bridge-backdrop">
      <div className="bridge-backdrop-frame">
        <svg viewBox={`0 0 ${WIDTH} 760`} style={style} className="bridge-drawing">
          <g className="bridge-ground">
            <path d="M0 536l90-6 100 10 90 8h112l12 42-6 38 32 44-6 34 46 32 50 12" />
            <path d="M1600 548l-100-8-90 26-48 44-22 40h-134l-18 40 8 26-46 26-54 8" />
            <path d="M520 750h576M640 756h70M860 757h110M410 612l40 6M438 692l30 10M1184 702l-36 10M1370 598l44-10" />
          </g>

          <Line d={`M${TOWER - 50} ${GIRDER}V548`} from={0} len={0.08} />
          <Line d={`M${TOWER + 50} ${GIRDER}V548`} from={0} len={0.08} />
          <Line d={`M${WIDTH - TOWER - 50} 650l6-${650 - GIRDER}`} from={0} len={0.12} />
          <Line d={`M${WIDTH - TOWER + 50} 650l-6-${650 - GIRDER}`} from={0} len={0.12} />
          <Line d={`M${WIDTH - TOWER - 53} 566h106`} from={0.1} len={0.04} />

          <Side />
          <Side mirrored />
        </svg>
      </div>
    </div>
  );
}
