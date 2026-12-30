import type { Metadata } from "next";
import Link from "next/link";
import BridgeBackdrop from "@/components/BridgeBackdrop";
import JobFigures from "@/components/JobFigures";
import NameBridge from "@/components/NameBridge";
import ProjectFolder from "@/components/ProjectFolder";
import StackChips from "@/components/StackChips";
import ScrollEffects from "@/components/ScrollEffects";
import { experience } from "@/data/experience";
import { projects, sideProjects } from "@/data/projects";
import { portrait } from "@/data/portrait";
import { siteUrl } from "@/data/site";
import { resolveJobScreenshots, resolveScreenshots } from "@/lib/media";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Tells search engines who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mahesh Nanavare",
  url: siteUrl,
  image: siteUrl + portrait.src,
  jobTitle: "Software Developer",
  address: { "@type": "PostalAddress", addressLocality: "Bristol", addressCountry: "GB" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Bristol" },
  sameAs: ["https://github.com/MaheshNanavare"],
};

// A job's main screenshot comes first on its page, but the folder's front
// sheet is its last.
const frontLast = <T,>([first, ...rest]: T[]) => [...rest, first];

export default function Home() {
  const work = projects.map((project) => ({
    project,
    shots: resolveScreenshots(project),
  }));

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
    />
    <ScrollEffects>
      <section className="w-full bg-signal text-iron">
        <h1 className="pt-10 md:pt-12">
          <span className="sr-only">Mahesh Nanavare</span>
          <NameBridge />
        </h1>
        <div className="hero-rise mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-6 px-5 pt-9 pb-12 sm:px-8">
          <p className="max-w-[34ch] text-xl leading-snug font-medium md:text-2xl">
            Software developer in Bristol. I build websites, internal tools and
            a chess game you win by losing.
          </p>
          <a
            href="#work"
            className="rounded-full bg-iron px-6 py-3 font-semibold text-on-iron hover:bg-on-iron hover:text-iron transition-colors"
          >
            See my work
          </a>
        </div>
      </section>

      {/* One stretch of ground under everything below the hero: the content
          scrolls over a bridge that is drawn as it goes. */}
      <div className="bridge-ground-panel relative w-full">
        <BridgeBackdrop />
        <section id="experience" aria-labelledby="experience-heading" className="relative w-full">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[14rem_minmax(0,1fr)] md:py-20">
            <h2 id="experience-heading" className="type-display text-3xl text-ink">
              Experience
            </h2>
            <div className="grid gap-12">
              {experience.map((job) => (
                <article key={job.company}>
                  <div className="border-t-4 border-ink pt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="type-wide text-xl font-extrabold text-ink">
                        {job.role},{" "}
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-signal decoration-2 underline-offset-4 hover:text-ink-muted transition-colors"
                        >
                          {job.company}
                          <span aria-hidden> ↗</span>
                        </a>
                      </h3>
                      <p className="text-ink-muted tabular-nums">
                        {job.location} · {job.dates}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid items-start gap-x-10 gap-y-8 lg:grid-cols-2">
                    <div>
                      <p className="max-w-[62ch] text-ink-muted">{job.summary}</p>
                      <p className="mt-3 max-w-[62ch] text-ink">{job.intro}</p>
                      <div className="mt-5">
                        <StackChips items={job.stack} />
                      </div>
                    </div>
                    <ProjectFolder
                      href={`/experience/${job.slug}`}
                      name={job.company}
                      note="Open to see what I do there"
                      shots={frontLast(resolveJobScreenshots(job))}
                    />
                  </div>

                  <div className="mt-8">
                    <JobFigures figures={job.figures} />
                  </div>
                </article>
              ))}
              <div className="border-t-4 border-ink pt-4">
                <h3 className="type-wide text-xl font-extrabold text-ink">
                  MSc Computer Science, University of Bristol
                </h3>
              </div>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="relative w-full">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-end md:gap-10">
              <h2
                id="work-heading"
                className="type-display text-[clamp(2.25rem,5.5vw,4.5rem)] text-ink"
              >
                Projects
              </h2>
              <p className="max-w-[52ch] text-lg text-ink-muted">
                Websites and tools I built or designed for real organisations.
                Open a folder for the story and screenshots.
              </p>
            </div>

            <ul className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-12 md:mt-20">
              {work.map(({ project, shots }, i) => (
                <li
                  key={project.slug}
                  className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc((100%-5rem)/3)]"
                >
                  <ProjectFolder
                    href={`/projects/${project.slug}`}
                    name={project.name}
                    note={project.role}
                    shots={shots}
                    index={i}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-xs text-ink-muted">
              Venue Scout map data © OpenStreetMap contributors
            </p>

            <h3 className="type-wide mt-20 text-xl font-extrabold text-ink">
              Side game development
            </h3>
            <Link
              href="/projects/rex-sapiens"
              className="group mt-5 grid items-center overflow-hidden rounded-xl border border-rule bg-stone transition-colors hover:border-ink-muted md:grid-cols-[1.35fr_1fr]"
            >
              {/* Static export: next/image optimisation is off, a plain img is equivalent. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/projects/rex-sapiens/banner.webp"
                alt=""
                width={1024}
                height={500}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="p-5 sm:p-7">
                <span className="type-wide block text-2xl font-extrabold text-ink">
                  Rex Sapiens
                </span>
                <span className="mt-2 block text-ink-muted">
                  A dinosaur platformer for Android: seven worlds, 52 levels,
                  and one family that refuses to die out.
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span aria-hidden className="size-2 bg-signal" />
                  Work in progress, in testing on Google Play
                </span>
                <span className="link-signal mt-4 inline-block text-sm font-semibold text-ink">
                  See the game
                </span>
              </span>
            </Link>
            <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {sideProjects.map((game) => (
                <li key={game.name}>
                  <a
                    href={game.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-center gap-4 rounded-xl border border-rule bg-stone p-3 transition-colors hover:border-ink-muted"
                  >
                    {/* Static export: next/image optimisation is off, a plain img is equivalent. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={game.thumb}
                      alt=""
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-20 shrink-0 rounded-md object-cover object-top min-[400px]:w-28 sm:w-40"
                    />
                    <span className="min-w-0">
                      <span className="type-wide block font-extrabold text-ink">{game.name}</span>
                      <span className="block text-sm text-ink-muted">{game.description}</span>
                      <span className="link-signal mt-1 inline-block text-sm font-semibold text-ink">
                        {game.linkText} <span aria-hidden>↗</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </ScrollEffects>
    </>
  );
}
