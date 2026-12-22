export function JunctionMarkers({ position = "bottom" }: { position?: "top" | "bottom" | "both" }) {
  const showTop = position === "top" || position === "both";
  const showBottom = position === "bottom" || position === "both";

  const markerClass =
    "pointer-events-none absolute z-10 grid size-3 place-items-center font-mono text-[11px] leading-none text-muted-foreground/60 select-none";

  return (
    <>
      {showTop && (
        <>
          <span aria-hidden="true" className={`${markerClass} -top-[6.5px] -left-[6.5px]`}>+</span>
          <span aria-hidden="true" className={`${markerClass} -top-[6.5px] -right-[6.5px]`}>+</span>
        </>
      )}
      {showBottom && (
        <>
          <span aria-hidden="true" className={`${markerClass} -bottom-[6.5px] -left-[6.5px]`}>+</span>
          <span aria-hidden="true" className={`${markerClass} -right-[6.5px] -bottom-[6.5px]`}>+</span>
        </>
      )}
    </>
  );
}
