/**
 * Faint pen-sketch of a temple gopuram, printed behind the calendar page
 * like the line drawings on traditional Tamil daily calendars. Decorative.
 */
const TIERS = 7;

export default function TempleSketch({ className }) {
  const tiers = [];
  for (let i = 0; i < TIERS; i += 1) {
    const bottom = 300 - i * 34;
    const half = 92 - i * 10;
    const top = bottom - 34;
    const inset = half - 6;
    const niches = 5 - Math.floor(i / 2);
    tiers.push(
      <g key={i}>
        <path d={`M${100 - half} ${bottom} L${100 - inset} ${top} L${100 + inset} ${top} L${100 + half} ${bottom}`} />
        <path d={`M${100 - inset + 4} ${top + 8} H${100 + inset - 4}`} />
        {/* niches */}
        {Array.from({ length: niches }, (_, n) => {
          const x = 100 - inset + 12 + ((inset - 12) * 2 * n) / (niches - 1);
          return <path key={n} d={`M${x - 4} ${bottom - 4} V${top + 14} Q${x} ${top + 9} ${x + 4} ${top + 14} V${bottom - 4}`} />;
        })}
      </g>,
    );
  }
  const crownBase = 300 - TIERS * 34;
  return (
    <svg className={className} viewBox="0 0 200 380" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {/* base and doorway */}
        <path d="M0 378 H200 M4 378 V300 H196 V378" />
        <path d="M84 378 V334 Q100 314 116 334 V378" />
        <path d="M12 312 H188 M12 324 H76 M124 324 H188" />
        {tiers}
        {/* barrel-vaulted crown with kalasams */}
        <path d={`M30 ${crownBase} Q100 ${crownBase - 42} 170 ${crownBase}`} />
        <path d={`M38 ${crownBase - 2} H162`} />
        {[60, 80, 100, 120, 140].map((x) => (
          <path key={x} d={`M${x - 4} ${crownBase - 25} Q${x} ${crownBase - 40} ${x + 4} ${crownBase - 25} Z M${x} ${crownBase - 40} V${crownBase - 46}`} />
        ))}
      </g>
    </svg>
  );
}
