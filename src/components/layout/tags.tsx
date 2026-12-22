export function Tags({ items }: { items: readonly string[] }) {
  if (!items.length) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">{item}</li>
      ))}
    </ul>
  );
}
