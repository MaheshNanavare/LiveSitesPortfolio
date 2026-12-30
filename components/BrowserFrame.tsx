import { CompareImages, type Version } from "@/components/CompareTabs";
import type { ResolvedScreenshot } from "@/lib/media";

// A screenshot in a minimal browser window. When the shot has a before image
// of the old site, it holds every version and shows the one picked by the
// project's buttons (see app/projects/[slug]/page.tsx).
export default function BrowserFrame({
  shot,
  beforeLabel = "old site",
}: {
  shot: ResolvedScreenshot;
  beforeLabel?: string;
}) {
  const versions: Version[] | null =
    shot.ready && shot.before
      ? [
          {
            key: "before",
            src: shot.before,
            alt: `${shot.caption} on the ${beforeLabel}, before the rebuild`,
          },
          ...(shot.concept
            ? [{ key: "concept" as const, src: shot.concept, alt: `${shot.caption} in my design concept` }]
            : []),
          {
            key: "live",
            src: shot.src,
            alt: `${shot.caption}, ${shot.url}`,
          },
        ]
      : null;

  return (
    <figure
      className="flex h-full flex-col overflow-hidden rounded-xl border border-rule bg-stone shadow-[0_30px_60px_-30px_rgb(4_10_13/0.55)]"
    >
      <div
        className="flex items-center gap-3 border-b border-rule px-3 py-2 text-ink-muted"
      >
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-current opacity-35" />
          <span className="size-2.5 rounded-full bg-current opacity-35" />
          <span className="size-2.5 rounded-full bg-current opacity-35" />
        </span>
        <span
          className="min-w-0 truncate rounded-full bg-stone-deep px-3 py-0.5 text-xs"
        >
          {shot.url}
        </span>
      </div>

      <div
        className="relative aspect-[16/10] overflow-hidden"
      >
        {versions ? (
          <CompareImages versions={versions} />
        ) : shot.ready ? (
          // Static export: next/image optimisation is off, a plain img is equivalent.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shot.src}
            alt={`${shot.caption}, ${shot.url}`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="media-hatch absolute inset-0 flex items-end p-4 text-xs text-on-iron-muted">
            <span className="break-all">public{shot.src}</span>
          </div>
        )}
        <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-iron/80 px-3 py-1 text-xs font-semibold text-on-iron backdrop-blur-sm">
          {shot.caption}
        </figcaption>
      </div>
    </figure>
  );
}
