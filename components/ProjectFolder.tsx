import type { CSSProperties } from "react";
import Link from "next/link";
import type { ResolvedScreenshot } from "@/lib/media";

const depth = (px: number) => ({ "--depth": `${px}px` }) as CSSProperties;

// A folder holding three screenshots that fan out on hover, while the whole
// folder tilts towards the pointer with its layers at different depths (see
// data-tilt in globals.css). Links to the page of a project or a job. The
// third sheet is the front one. `index` numbers it and makes the name a
// heading, for a list of folders.
export default function ProjectFolder({
  href,
  name,
  note,
  shots,
  index,
}: {
  href: string;
  name: string;
  note: string;
  shots: ResolvedScreenshot[];
  index?: number;
}) {
  const [left, right, front] = shots;
  const Name = index === undefined ? "p" : "h3";

  return (
    <Link
      href={href}
      className="group block rounded-2xl"
      aria-label={`${name}, ${note}. Read more and see screenshots.`}
    >
      <div
        data-tilt="8"
        className="relative mx-auto aspect-[4/3] w-full max-w-[22rem] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-focus-visible:-translate-y-2"
      >
        <FolderShape className="fill-iron-raised stroke-iron-rule" />

        <div aria-hidden data-tilt-layers className="absolute inset-x-[10%] top-[20%] bottom-[18%]">
          <Sheet
            shot={left}
            depthPx={20}
            className="left-0 top-[16%] w-[58%] -rotate-[8deg] group-hover:-translate-x-[12%] group-hover:-translate-y-[10%] group-hover:-rotate-[15deg] group-focus-visible:-translate-x-[12%] group-focus-visible:-rotate-[15deg]"
          />
          <Sheet
            shot={right}
            depthPx={20}
            className="right-0 top-[16%] w-[58%] rotate-[8deg] group-hover:translate-x-[12%] group-hover:-translate-y-[10%] group-hover:rotate-[15deg] group-focus-visible:translate-x-[12%] group-focus-visible:rotate-[15deg]"
          />
          <Sheet
            shot={front}
            depthPx={45}
            className="left-1/2 top-0 z-10 w-[64%] -translate-x-1/2 group-hover:-translate-y-[22%] group-focus-visible:-translate-y-[22%]"
          />
        </div>

        <div
          data-depth
          style={depth(60)}
          className="absolute inset-x-0 bottom-0 z-20 flex h-[44%] flex-col justify-end rounded-2xl border border-white/10 bg-iron/60 p-4 backdrop-blur-md sm:p-5"
        >
          {index !== undefined && (
            <span className="text-xs text-on-iron-muted tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <Name className="type-wide mt-1 text-lg leading-tight font-extrabold text-on-iron">
            {name}
          </Name>
          <p className="mt-0.5 flex items-center gap-2 text-sm text-on-iron-muted">
            <span className="size-1.5 bg-signal" />
            {note}
          </p>
        </div>
      </div>
    </Link>
  );
}

function FolderShape({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 150"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
    >
      <path
        d="M0 14a14 14 0 0 1 14-14h50a14 14 0 0 1 12 7l6 11h104a14 14 0 0 1 14 14v104a14 14 0 0 1-14 14H14A14 14 0 0 1 0 136Z"
        className={className}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Sheet({
  shot,
  depthPx,
  className,
}: {
  shot: ResolvedScreenshot;
  depthPx: number;
  className: string;
}) {
  return (
    <div
      data-depth
      style={depth(depthPx)}
      className={`absolute aspect-[16/10] overflow-hidden rounded-md border border-white/10 bg-iron shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-out ${className}`}
    >
      {shot.ready ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={shot.thumb}
          alt=""
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="media-hatch h-full w-full" />
      )}
    </div>
  );
}
