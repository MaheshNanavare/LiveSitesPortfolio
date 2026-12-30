// Points under short headings, on the pages of jobs and projects.
export default function PointGroups({
  groups,
}: {
  groups: { label: string; points: string[] }[];
}) {
  return (
    <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-2">
      {groups.map((group) => (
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
  );
}
