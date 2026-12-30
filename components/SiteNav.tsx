import Link from "next/link";

const links = [
  { href: "/#experience", label: "Experience", section: "experience" },
  { href: "/#work", label: "Projects", section: "work" },
  // Writing link hidden until the first blog post is published:
  // { href: "/blog", label: "Writing" },
];

// The highlighted link and the progress line are styled in globals.css from
// what ScrollEffects sets on <html>, so this needs no client code.
export default function SiteNav() {
  return (
    <header className="surface-iron sticky top-0 z-50 w-full border-b border-iron-rule">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="type-wide flex items-center gap-1.5 text-[15px] font-extrabold tracking-tight whitespace-nowrap text-on-iron hover:text-signal transition-colors min-[400px]:text-base sm:gap-2.5 sm:text-lg"
        >
          <LogoMark />
          <span className="nav-name">Mahesh Nanavare</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm whitespace-nowrap text-on-iron-muted min-[360px]:gap-4 min-[400px]:gap-5 sm:gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-nav={link.section}
              className="hidden py-1.5 hover:text-on-iron transition-colors sm:inline"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:mpnanavare@gmail.com"
            className="rounded-full bg-signal px-3 py-1.5 font-semibold min-[360px]:px-3.5 min-[400px]:px-4 text-iron hover:bg-on-iron transition-colors"
          >
            Email me
          </a>
        </nav>
      </div>
      <span aria-hidden className="page-progress" />
    </header>
  );
}

// An M drawn as a suspension bridge: two towers and the sagging cable.
// app/icon.svg is the same mark.
function LogoMark() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-7 shrink-0">
      <rect width="32" height="32" rx="7" fill="var(--color-signal)" />
      <path
        d="M9 24V8Q16 22 23 8V24"
        fill="none"
        stroke="var(--color-iron)"
        strokeWidth="3"
        strokeLinecap="square"
      />
    </svg>
  );
}
