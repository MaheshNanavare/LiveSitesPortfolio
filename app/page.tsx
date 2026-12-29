import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import BridgeBackdrop from "@/components/BridgeBackdrop";
import BrowserFrame from "@/components/BrowserFrame";
import JobFigures from "@/components/JobFigures";
import NameBridge from "@/components/NameBridge";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import ProjectFolder from "@/components/ProjectFolder";
import StackChips from "@/components/StackChips";
import StickyStack from "@/components/StickyStack";
import { experience } from "@/data/experience";
import { projects, sideProjects } from "@/data/projects";
import { portrait } from "@/data/portrait";
import { siteUrl } from "@/data/site";
import { resolveJobScreenshot, resolveScreenshots } from "@/lib/media";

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

const delay = (i: number) => ({ "--reveal-i": i }) as CSSProperties;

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
    <StickyStack>
      <section data-panel className="panel w-full bg-signal text-iron">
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

      <span id="experience" className="stack-anchor" />
      <section data-panel aria-labelledby="experience-heading" className="panel bg-stone w-full">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[14rem_minmax(0,1fr)] md:py-20">
          <h2 id="experience-heading" data-reveal className="type-display text-3xl text-ink">
            Experience
          </h2>
          <div className="grid gap-12">
            {experience.map((job) => (
              <article key={job.company}>
                <div data-reveal style={delay(1)} className="border-t-4 border-ink pt-4">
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
                  <div data-reveal style={delay(2)}>
                    <p className="max-w-[62ch] text-ink-muted">{job.summary}</p>
                    <p className="mt-3 max-w-[62ch] text-ink">{job.intro}</p>
                    <div className="mt-5">
                      <StackChips items={job.stack} />
                    </div>
                    <Link
                      href={`/experience/${job.slug}`}
                      className="mt-6 inline-block rounded-full bg-signal px-6 py-3 font-semibold text-iron hover:bg-iron hover:text-on-iron transition-colors"
                    >
                      Read about my work at {job.company}
                    </Link>
                  </div>
                  <div data-reveal style={delay(3)}>
                    <BrowserFrame shot={resolveJobScreenshot(job)} tone="light" />
                  </div>
                </div>

                <div data-reveal style={delay(2)} className="mt-8">
                  <JobFigures figures={job.figures} />
                </div>
              </article>
            ))}
            <div data-reveal className="border-t-4 border-ink pt-4">
              <h3 className="type-wide text-xl font-extrabold text-ink">
                MSc Computer Science, University of Bristol
              </h3>
            </div>
          </div>
        </div>
      </section>

      <span id="work" className="stack-anchor" />
      <section data-panel aria-labelledby="work-heading" className="panel surface-iron w-full">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-end md:gap-10">
            <h2
              id="work-heading"
              data-reveal
              className="type-display text-[clamp(2.25rem,5.5vw,4.5rem)] text-on-iron"
            >
              Projects
            </h2>
            <p data-reveal style={delay(1)} className="max-w-[52ch] text-lg text-on-iron-muted">
              Live sites I built or designed for real organisations. Open a
              folder for three pages from each one.
            </p>
          </div>

          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-20">
            {work.map(({ project, shots }, i) => (
              <li key={project.slug} data-reveal style={delay(i)}>
                <ProjectFolder project={project} shots={shots} index={i} />
              </li>
            ))}
          </ul>

          <h3 data-reveal className="type-wide mt-20 text-xl font-extrabold text-on-iron">
            Games, just for fun
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {sideProjects.map((game, i) => (
              <li key={game.name} data-reveal style={delay(i)}>
                <a
                  href={game.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-xl border border-iron-rule p-3 transition-colors hover:border-on-iron-muted"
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
                    <span className="type-wide block font-extrabold text-on-iron">{game.name}</span>
                    <span className="block text-sm text-on-iron-muted">{game.description}</span>
                    <span className="mt-1 block text-sm font-semibold text-signal group-hover:underline">
                      {game.linkText} <span aria-hidden>↗</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* One panel for all the case studies: their content scrolls over a
          shared background that stays put, darkens step by step from the
          first case study to the last, and builds the bridge. The panel only sticks once its end is on
          screen, so links from above it (the project folders) can target
          the case studies' own ids. */}
      <div data-panel className="panel scene-panel relative w-full">
        <BridgeBackdrop scenes={work.length} />
        {work.map(({ project, shots }, i) => (
          <ProjectCaseStudy
            key={project.slug}
            project={project}
            shots={shots}
            index={i}
            total={work.length}
            shade={work.length > 1 ? i / (work.length - 1) : 0}
          />
        ))}
      </div>
    </StickyStack>
    </>
  );
}
