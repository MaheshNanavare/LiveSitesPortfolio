export default function StackChips({ items }: { items: string[] }) {
  return (
    <ul aria-label="Tools used" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-rule px-3 py-0.5 text-sm text-ink-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
