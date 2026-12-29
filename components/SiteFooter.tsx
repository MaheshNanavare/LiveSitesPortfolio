import CopyEmail from "@/components/CopyEmail";
import MediaSlot from "@/components/MediaSlot";
import { portrait } from "@/data/portrait";
import { resolveMedia } from "@/lib/media";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-iron w-full border-t border-iron-rule">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        {/* Same shape as the photo (960×1259), so none of it is cropped */}
        <div className="mb-8 aspect-[960/1259] w-32 overflow-hidden rounded-lg sm:w-40">
          <MediaSlot media={resolveMedia(portrait)} />
        </div>
        <p className="text-on-iron-muted">Open to software developer roles. Say hello.</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="mailto:mpnanavare@gmail.com"
            className="type-display text-[clamp(1.375rem,6vw,2.5rem)] [overflow-wrap:anywhere] text-on-iron hover:text-signal transition-colors md:text-[clamp(2.5rem,5.2vw,3.75rem)]"
          >
            {/* When it can't fit one line, it breaks after the @ */}
            mpnanavare@<wbr />gmail.com
          </a>
          <CopyEmail email="mpnanavare@gmail.com" />
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-iron-rule pt-6 text-sm text-on-iron-muted sm:flex-row sm:justify-between">
          <p>&copy; {year} Mahesh Nanavare</p>
          <a
            href="https://github.com/MaheshNanavare"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-on-iron transition-colors"
          >
            GitHub <span aria-hidden>↗</span>
          </a>
          <p>Bristol, UK</p>
        </div>
      </div>
    </footer>
  );
}
