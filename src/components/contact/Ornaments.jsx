/* Small gold ornaments for the Contact page, drawn as SVG so they stay crisp. */

/** Vel (spear-tip) emblem between two gold rules. */
export function VelDivider({ className = '' }) {
  return (
    <span className={`orn-vel-divider ${className}`} aria-hidden="true">
      <span className="orn-vel-divider__line" />
      <svg viewBox="0 0 24 40" width="18" height="30">
        <defs>
          <linearGradient id="orn-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dc8f" />
            <stop offset="0.5" stopColor="#d4a017" />
            <stop offset="1" stopColor="#8a5a12" />
          </linearGradient>
        </defs>
        <path d="M12 1 C17 9 19 15 12 25 C5 15 7 9 12 1 Z" fill="url(#orn-gold)" />
        <path d="M12 7 C14.5 12 15 15 12 20 C9 15 9.5 12 12 7 Z" fill="#fff3d0" opacity="0.6" />
        <rect x="11" y="25" width="2" height="14" rx="1" fill="#b9831f" />
        <rect x="8" y="26" width="8" height="2" rx="1" fill="#d4a017" />
      </svg>
      <span className="orn-vel-divider__line" />
    </span>
  );
}

/** Curling gold scroll, used on the ends of ribbon headings and dividers. */
export function Flourish({ flip = false, className = '' }) {
  return (
    <svg className={`orn-flourish ${className}`} viewBox="0 0 64 24" width="54" height="20" aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <g fill="none" stroke="#d4a017" strokeWidth="1.8" strokeLinecap="round">
        <path d="M62 12 H30" />
        <path d="M30 12 C22 12 18 4 11 5 C5 6 4 13 9 14 C13 15 14 10 11 9" />
        <path d="M30 12 C22 12 18 20 11 19 C5 18 4 11 9 10" opacity="0.7" />
      </g>
      <path d="M36 12 L41 8 L46 12 L41 16 Z" fill="#e9b949" />
    </svg>
  );
}

/** Tiny lotus under each contact card. */
export function LotusMark() {
  return (
    <svg className="orn-lotus" viewBox="0 0 40 16" width="40" height="16" aria-hidden="true">
      <g fill="none" stroke="#d4a017" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M20 2 C23 6 23 10 20 14 C17 10 17 6 20 2 Z" fill="rgba(246,220,143,0.45)" />
        <path d="M20 14 C15 12 12 8 12 5 C16 6 19 9 20 14 Z" />
        <path d="M20 14 C25 12 28 8 28 5 C24 6 21 9 20 14 Z" />
        <path d="M20 14 C13 14 8 11 5 8 C10 8 15 10 20 14 Z" />
        <path d="M20 14 C27 14 32 11 35 8 C30 8 25 10 20 14 Z" />
        <path d="M2 14 H38" opacity="0.6" />
      </g>
    </svg>
  );
}

/** Violet ribbon heading with gold flourishes either side. */
export function RibbonHeading({ id, children, as: Tag = 'h2', className = '' }) {
  return (
    <div className={`orn-ribbon ${className}`}>
      <Flourish />
      <Tag id={id} className="orn-ribbon__title">{children}</Tag>
      <Flourish flip />
    </div>
  );
}
