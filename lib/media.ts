import fs from "fs";
import path from "path";
import type { Job } from "@/data/experience";
import type { Media } from "@/data/portrait";
import type { Project, Screenshot } from "@/data/projects";

export type ResolvedMedia = Media & { ready: boolean; posterReady: boolean };

export type ResolvedScreenshot = Screenshot & {
  src: string;
  thumb: string;
  url: string;
  ready: boolean;
  // The same page on the old site, when there's one to compare against.
  before: string | null;
  // A design concept for the same page, shown beside the live site.
  concept: string | null;
};

// Build-time check for whether a media file has been added to public/.
// Missing files render as a labelled placeholder instead of a broken tag.
function existsInPublic(src: string | undefined) {
  if (!src) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

export function resolveMedia(media: Media): ResolvedMedia {
  return {
    ...media,
    ready: existsInPublic(media.src),
    posterReady: existsInPublic(media.poster),
  };
}

function resolveShot(shot: Screenshot, base: string, url: string): ResolvedScreenshot {
  const src = `${base}.webp`;
  const thumb = `${base}-sm.webp`;
  const before = `${base}-before.webp`;
  const concept = `${base}-concept.webp`;
  return {
    ...shot,
    src,
    thumb: existsInPublic(thumb) ? thumb : src,
    url,
    ready: existsInPublic(src),
    before: existsInPublic(before) ? before : null,
    concept: existsInPublic(concept) ? concept : null,
  };
}

export function resolveScreenshots(project: Project): ResolvedScreenshot[] {
  // A project without a public address shows its name in the address bar
  const url = (page: string) =>
    project.liveUrl ? new URL(project.liveUrl).host + page : project.name;

  return project.screenshots.map((shot, i) =>
    resolveShot(shot, `/media/projects/${project.slug}/${i + 1}`, url(shot.page)),
  );
}

export function resolveJobScreenshots(job: Job): ResolvedScreenshot[] {
  const { host } = new URL(job.companyUrl);

  return job.screenshots.map((shot, i) =>
    resolveShot(shot, `/media/experience/${job.slug}/${i + 1}`, host + shot.page),
  );
}
