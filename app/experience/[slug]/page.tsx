import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserFrame from "@/components/BrowserFrame";
import JobFigures from "@/components/JobFigures";
import PointGroups from "@/components/PointGroups";
import StackChips from "@/components/StackChips";
import { experience } from "@/data/experience";
import { resolveJobScreenshots } from "@/lib/media";

function getJob(slug: string) {
  return experience.find((job) => job.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return experience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);

  return {
    title: `${job.role}, ${job.company} | Mahesh Nanavare`,
    description: job.summary,
    alternates: { canonical: `/experience/${slug}` },
  };
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJob(slug);

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
      <Link
        href="/#experience"
        className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
      >
        <span aria-hidden>← </span>
        Back to experience
      </Link>

      <p className="mt-10 text-sm text-ink-muted tabular-nums">
        {job.location} · {job.dates}
      </p>
      <h1 className="type-display mt-3 text-[clamp(1.75rem,6vw,3.5rem)] break-words text-ink">
        {job.role}, {job.company}
      </h1>

      <p className="mt-8 max-w-[62ch] text-lg text-ink-muted">{job.summary}</p>
      <p className="mt-4 max-w-[62ch] text-lg text-ink">{job.intro}</p>
      <div className="mt-6">
        <StackChips items={job.stack} />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {resolveJobScreenshots(job).map((shot, i) => (
          <div key={shot.src} className={i === 0 ? "md:col-span-2" : ""}>
            <BrowserFrame shot={shot} />
          </div>
        ))}
      </div>

      <div className="mt-12">
        <JobFigures figures={job.figures} />
      </div>

      <h2 className="type-display mt-16 text-3xl text-ink">What I&apos;ve done</h2>
      <PointGroups groups={job.groups} />

      <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={job.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-signal px-6 py-3 font-semibold text-iron hover:bg-iron hover:text-on-iron transition-colors"
        >
          Visit {new URL(job.companyUrl).host} <span aria-hidden>↗</span>
        </a>
        <Link href="/#experience" className="link-signal text-ink">
          Back to experience
        </Link>
      </div>
    </article>
  );
}
