type MarqueeStripProps = {
  items: string[];
  repeat?: number;
};

export function MarqueeStrip({ items, repeat = 3 }: MarqueeStripProps) {
  const phrase = `${items.join("\u00a0•\u00a0")}\u00a0•\u00a0`;
  const group = phrase.repeat(repeat);

  return (
    <div
      aria-hidden="true"
      className="mt-10 overflow-x-clip md:mt-14 lg:mt-18"
    >
      <div className="-ml-[2%] w-[104%] -rotate-[1.2deg] bg-coral py-4 text-navy">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          <span className="shrink-0 text-h3 whitespace-nowrap">{group}</span>
          <span className="shrink-0 text-h3 whitespace-nowrap">{group}</span>
        </div>
      </div>
    </div>
  );
}
