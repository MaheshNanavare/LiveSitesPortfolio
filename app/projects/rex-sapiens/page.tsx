import type { Metadata } from "next";
import Link from "next/link";
import PointGroups from "@/components/PointGroups";
import StackChips from "@/components/StackChips";
import YouTubeVideo from "@/components/YouTubeVideo";

export const metadata: Metadata = {
  title: "Rex Sapiens, Android game in progress | Mahesh Nanavare",
  description:
    "A 2D dinosaur platformer for Android with seven worlds and 52 levels, in testing on Google Play.",
  alternates: { canonical: "/projects/rex-sapiens" },
};

// Not released yet: no store link, and the repository is private. Every fact
// here is from the owner's fact sheet, so don't add numbers or reviews.
const media = "/media/projects/rex-sapiens";

const pictures = [
  { file: "meteor-shower", caption: "Sheltering from meteors in the first world" },
  { file: "avalanche", caption: "Outrunning an avalanche" },
  { file: "falling-ground", caption: "The Sprinter on breaking ground" },
  { file: "spear-throw", caption: "Facing the dragon with a spear" },
];

const groups = [
  {
    label: "Hatch an egg, become something else",
    points: [
      "Eggs turn the hero into one of six other dinosaurs for a few seconds: one glides, one smashes rock, one dives, one slams through ice, one outruns danger and one jumps twice.",
      "From the second world on, eggs are carried and hatched when needed, so choosing the moment is the puzzle.",
    ],
  },
  {
    label: "Fair, not easy",
    points: [
      "Lava, a giant wave, an avalanche, an earthquake and a wildfire chase the player, but dangers warn first and a retry takes about a second.",
      "No ads, purchases, account or data collection, and it plays fully offline.",
    ],
  },
  {
    label: "Levels are data",
    points: [
      "All 52 levels are JSON files read by one loader, so they can be checked and changed without touching game code.",
      "Custom tools report pacing, rest periods, checkpoint spacing and repeated patterns.",
    ],
  },
  {
    label: "Bots play the game",
    points: [
      "Automatic players run through levels, including a deliberately clumsy one, to show that a level can be finished and isn't unfair.",
      "788 automated tests cover movement, levels, saving and menus.",
    ],
  },
];

export default function RexSapiensPage() {
  return (
    <article className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
      <Link
        href="/#work"
        className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
      >
        <span aria-hidden>← </span>
        Back to projects
      </Link>

      <h1 className="type-display mt-10 text-[clamp(2.25rem,7vw,4.5rem)] break-words text-ink">
        Rex Sapiens
      </h1>
      <p className="mt-4 flex items-center gap-3 font-semibold text-ink">
        <span aria-hidden className="size-2 shrink-0 bg-signal" />
        Work in progress, in testing on Google Play
      </p>

      {/* Static export: next/image optimisation is off, a plain img is equivalent. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${media}/banner.webp`}
        alt="Rex Sapiens: a green dinosaur holding a spear beside a nest, with a dragon on the rocks behind"
        width={1024}
        height={500}
        className="mt-10 w-full rounded-xl"
      />

      <p className="mt-10 max-w-[62ch] text-lg text-ink">
        History says they died. They adapted. The meteors fall, and a small
        dinosaur runs. In each new world a later descendant takes over, stronger
        and smarter than the last, until one stands upright, carries spears and
        climbs a mountain to face a dragon.
      </p>
      <p className="mt-4 max-w-[62ch] text-lg text-ink-muted">
        A 2D platformer for Android phones with seven worlds and 52 levels. I
        started it in December 2026. Version 1 is in internal testing and
        version 2 is in development.
      </p>
      <div className="mt-6">
        <StackChips items={["Godot", "GDScript", "Python", "Shell", "Git", "Claude Code"]} />
      </div>

      <h2 className="sr-only">Trailer and pictures</h2>
      <div className="mt-14">
        <YouTubeVideo
          id="egv4MFp-SE4"
          title="Rex Sapiens trailer"
          poster={`${media}/dragon-fire.webp`}
        />
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {pictures.map(({ file, caption }) => (
          <figure key={file}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${media}/${file}.webp`}
              alt=""
              width={1440}
              height={810}
              loading="lazy"
              decoding="async"
              className="w-full rounded-lg"
            />
            <figcaption className="mt-2 text-sm text-ink-muted">{caption}</figcaption>
          </figure>
        ))}
      </div>

      <h2 className="type-display mt-16 text-3xl text-ink">How it plays and how it&apos;s built</h2>
      <PointGroups groups={groups} />

      <h2 className="type-display mt-16 text-3xl text-ink">How I made it</h2>
      <p className="mt-6 max-w-[62ch] text-ink">
        I set the idea, story direction and design goals, made the creative
        decisions, play-tested the game and directed its development. The code
        was written with Claude Code as an AI coding partner. Most of the art
        and the music were generated with Google Gemini from written prompts,
        then selected, cleaned up and fitted to the game with custom tools.
      </p>

      <div className="mt-16 border-t-4 border-ink pt-5">
        <Link href="/#work" className="link-signal text-ink">
          All projects
        </Link>
      </div>
    </article>
  );
}
