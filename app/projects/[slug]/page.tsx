import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserFrame from "@/components/BrowserFrame";
import { CompareButtons, CompareGroup } from "@/components/CompareTabs";
import JobFigures from "@/components/JobFigures";
import PointGroups from "@/components/PointGroups";
import StackChips from "@/components/StackChips";
import { projects } from "@/data/projects";
import { resolveScreenshots } from "@/lib/media";

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: `${project.name}, ${project.role} | Mahesh Nanavare`,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const shots = resolveScreenshots(project);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const compares = shots.some((shot) => shot.ready && shot.before);
  const hasConcept = shots.some((shot) => shot.ready && shot.before && shot.concept);

  const frames = (
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {shots.map((shot, i) => (
        <div key={shot.src} className={i === 0 ? "md:col-span-2" : ""}>
          <BrowserFrame shot={shot} beforeLabel={project.before} />
        </div>
      ))}
    </div>
  );

  return (
    <article className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
      <Link
        href="/#work"
        className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
      >
        <span aria-hidden>← </span>
        Back to projects
      </Link>

      <p className="mt-10 text-sm text-ink-muted">
        {project.role}
        {project.placeholder && " (placeholder)"}
      </p>
      <h1 className="type-display mt-3 text-[clamp(2.25rem,7vw,4.5rem)] break-words text-ink">
        {project.name}
      </h1>
      <p className="mt-8 max-w-[62ch] text-lg text-ink">{project.description}</p>
      {project.stack && (
        <div className="mt-6">
          <StackChips items={project.stack} />
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 empty:hidden">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-signal px-6 py-3 font-semibold text-iron hover:bg-iron hover:text-on-iron transition-colors"
          >
            Visit live site <span aria-hidden>↗</span>
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-signal text-ink"
          >
            Source code
          </a>
        )}
      </div>

      <h2 className="sr-only">Screenshots</h2>
      {compares ? (
        <CompareGroup initial={hasConcept ? "concept" : "live"}>
          <p className="mt-14 text-ink-muted">
            {hasConcept
              ? "Switch the screenshots between the old site, my concept and the live site now."
              : `Switch the screenshots between the ${project.before ?? "old site"} and the new site.`}
          </p>
          {/* The buttons stay under the header until the last screenshot has
              passed, so each one can be switched while it's on screen */}
          <div>
            <div className="sticky top-20 z-10 mt-4 w-fit">
              <CompareButtons
                label={`Show a version of the ${project.name} pages`}
                options={[
                  { key: "before", label: "Before" },
                  ...(hasConcept ? [{ key: "concept" as const, label: "My concept" }] : []),
                  { key: "live", label: hasConcept ? "Live now" : "After" },
                ]}
              />
            </div>
            {frames}
          </div>
        </CompareGroup>
      ) : (
        <div className="mt-14">{frames}</div>
      )}
      {project.credit && <p className="mt-4 text-sm text-ink-muted">{project.credit}</p>}

      {project.figures && (
        <div className="mt-12">
          <JobFigures figures={project.figures} />
        </div>
      )}
      {project.groups && (
        <>
          <h2 className="type-display mt-16 text-3xl text-ink">What it does</h2>
          <PointGroups groups={project.groups} />
        </>
      )}

      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 border-t-4 border-ink pt-5">
        <Link
          href={`/projects/${next.slug}`}
          className="type-wide link-signal text-xl font-extrabold text-ink"
        >
          Next: {next.name}
        </Link>
        <Link href="/#work" className="link-signal text-ink">
          All projects
        </Link>
      </div>
    </article>
  );
}
