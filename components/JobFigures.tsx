import CountUp from "@/components/CountUp";
import type { Figure } from "@/data/experience";

export default function JobFigures({ figures }: { figures: Figure[] }) {
  // The gaps show the rule colour behind, drawing the lines between figures
  return (
    <ul
      aria-label="Key figures"
      className={`grid gap-px border border-rule bg-rule ${
        figures.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {figures.map((figure) => (
        <li key={figure.label} className="bg-stone p-3 pb-4 sm:p-5">
          <span aria-hidden className="block h-1 w-10 bg-signal" />
          <p className={`type-display mt-4 text-ink ${
              figure.value < 1000 ? "text-4xl xl:text-5xl" : "text-[1.7rem] sm:text-4xl"
            }`}>
            <CountUp value={figure.value} />
            {figure.suffix}
          </p>
          <p className="mt-2 text-sm leading-snug text-ink-muted">{figure.label}</p>
        </li>
      ))}
    </ul>
  );
}
