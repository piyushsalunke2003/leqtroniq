const ITEMS = [
  "4K Cinematic",
  "8K Night Vision",
  "10X Optical Zoom",
  "Designed for Creators",
  "India First",
];

export function MarqueeStrip() {
  const content = ITEMS.join("  ·  ");

  return (
    <div
      className="overflow-hidden border-y border-hairline bg-surface py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-0 whitespace-nowrap">
        <span className="pr-0 text-xs uppercase tracking-[0.22em] text-text-faint">
          {content}&nbsp;&nbsp;·&nbsp;&nbsp;
        </span>
        <span className="pr-0 text-xs uppercase tracking-[0.22em] text-text-faint">
          {content}&nbsp;&nbsp;·&nbsp;&nbsp;
        </span>
      </div>
    </div>
  );
}
