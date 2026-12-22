export function RoleLine({ phrases }: { phrases: readonly string[] }) {
  return (
    <p className="mt-2 grid font-mono text-xs leading-5 text-muted-foreground sm:text-sm">
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true" className="role-primary col-start-1 row-start-1">{phrases[0]}</span>
      {phrases[1] && <span aria-hidden="true" className="role-alternate col-start-1 row-start-1 opacity-0 motion-reduce:hidden">{phrases[1]}</span>}
    </p>
  );
}
