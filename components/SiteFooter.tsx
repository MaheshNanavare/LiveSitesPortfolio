import CopyEmail from "@/components/CopyEmail";
import MediaSlot from "@/components/MediaSlot";
import { portrait } from "@/data/portrait";
import { resolveMedia } from "@/lib/media";

const email = "mpnanavare@gmail.com";

// The other end of the hero's bridge: the cable comes in from the left, dips
// over the words and rises to the portrait, which stands on the deck where a
// tower would. The deck runs the full width, like the one under the name.
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-iron relative w-full overflow-clip">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="footer-cable absolute inset-x-0 top-6 h-20 w-full md:h-28"
      >
        <path d="M0 0Q45 190 100 0" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl px-5 pt-36 sm:px-8 md:grid-cols-[minmax(0,1fr)_21rem] md:gap-10 md:pt-30 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="relative z-10 self-end pb-12 md:pb-16">
          <h2 className="type-display max-w-[14ch] text-[clamp(2.25rem,5.2vw,4rem)] text-on-iron">
            Open to software developer roles
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={`mailto:${email}`}
              className="link-signal text-lg font-semibold text-on-iron hover:text-signal transition-colors sm:text-2xl"
            >
              {email}
            </a>
            <CopyEmail email={email} />
          </div>
        </div>

        {/* Same shape as the photo (960×1259), so none of it is cropped */}
        <div className="footer-stand relative mx-auto aspect-[960/1259] w-64 self-end sm:w-72 md:w-full">
          <div className="footer-portrait relative h-full">
            <MediaSlot media={resolveMedia(portrait)} />
          </div>
        </div>
      </div>

      <div className="relative h-1.5 bg-signal" />

      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-6 text-sm text-on-iron-muted sm:px-8">
        <p>&copy; {year} Mahesh Nanavare</p>
        <p>Bristol, UK</p>
        <a
          href="https://github.com/MaheshNanavare"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-on-iron transition-colors"
        >
          GitHub <span aria-hidden>↗</span>
        </a>
      </div>
    </footer>
  );
}
