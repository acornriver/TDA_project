const ITEMS = [
    'Happy New Year 2027',
    '새해 복 많이 받으세요',
    'Open call 2026 — closed',
    '2 artists joined TDA',
    'Signal locked',
    'See you soon',
];

/** Endless phosphor news ticker. */
const Ticker = () => {
    const run = (hidden: boolean) => (
        <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {ITEMS.map((t) => (
                <span key={t} className="flex items-center">
                    <span className="px-6 md:px-10">{t}</span>
                    <span className="text-accent">●</span>
                </span>
            ))}
        </div>
    );

    return (
        <div className="relative z-10 border-y border-accent/30 bg-accent/[0.03] overflow-hidden py-3 md:py-4 font-mono text-[11px] md:text-sm uppercase tracking-[0.25em] text-white/80">
            <div className="flex w-max animate-ticker motion-reduce:animate-none">
                {run(false)}
                {run(true)}
            </div>
        </div>
    );
};

export default Ticker;
