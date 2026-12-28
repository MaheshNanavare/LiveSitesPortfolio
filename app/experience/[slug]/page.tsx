import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserFrame from "@/components/BrowserFrame";
import JobFigures from "@/components/JobFigures";
import StackChips from "@/components/StackChips";
import { experience } from "@/data/experience";
import { resolveJobScreenshot } from "@/lib/media";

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

      <div className="mt-12">
        <BrowserFrame shot={resolveJobScreenshot(job)} tone="light" />
      </div>

      <div className="mt-12">
        <JobFigures figures={job.figures} />
      </div>

      <h2 className="type-display mt-16 text-3xl text-ink">What I&apos;ve done</h2>
      <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-2">
        {job.groups.map((group) => (
          <div key={group.label}>
            <h3 className="type-wide font-extrabold text-ink">{group.label}</h3>
            <ul className="mt-3 grid gap-3">
              {group.points.map((point) => (
                <li key={point} className="flex max-w-[70ch] gap-4 text-ink">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-signal" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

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
