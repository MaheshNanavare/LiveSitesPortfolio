import CountUp from "@/components/CountUp";
import type { Job } from "@/data/experience";

export default function JobFigures({ figures }: { figures: Job["figures"] }) {
  // The gaps show the rule colour behind, drawing the lines between figures
  return (
    <ul
      aria-label="Key figures"
      className="grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-4"
    >
      {figures.map((figure) => (
        <li key={figure.label} className="bg-stone p-3 pb-4 sm:p-5">
          <span aria-hidden className="block h-1 w-10 bg-signal" />
          <p className="type-display mt-4 text-4xl text-ink xl:text-5xl">
            <CountUp value={figure.value} />
            {figure.suffix}
          </p>
          <p className="mt-2 text-sm leading-snug text-ink-muted">{figure.label}</p>
        </li>
      ))}
    </ul>
  );
}
