const MARQUEE_ITEMS = [
  '240–400 GSM Combed Cotton',
  'Indore Contemporary Atelier',
  'Style That Fits Your Budget',
  'Retail & Wholesale Ready',
  '4-Way Stretch Interlock',
  'Honest Everyday Luxury',
];

export function EditorialMarquee() {
  return (
    <div
      className="overflow-hidden border-y border-stone bg-white/70 py-3.5 select-none"
      aria-label="Brand craft highlights"
    >
      <div className="animate-editorial-marquee flex items-center gap-10">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="text-[11px] uppercase tracking-[0.24em] text-charcoal/80 font-medium whitespace-nowrap">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-olive/60" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
