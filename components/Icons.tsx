/* Line drawings & marks — all original, drawn for this site. */
type P = { className?: string };

export const Arrow = ({ className }: P) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowL = ({ className }: P) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

/** The tiger's sunglasses — brand signature. Lens glints follow the cursor when `data-eyes` is set. */
export const Glasses = ({ className }: P) => (
  <svg className={className} viewBox="0 0 200 84" aria-hidden="true" data-eyes>
    <path d="M78 38c7-8 37-8 44 0" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M4 30 14 34M196 30l-10 4" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <circle cx="46" cy="44" r="36" fill="#FF723B" />
    <circle cx="154" cy="44" r="36" fill="#FF723B" />
    <g className="glint" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".95">
      <path d="M30 40l12-12M34 50l18-18" />
      <path d="M138 40l12-12M142 50l18-18" />
    </g>
  </svg>
);

export const Bolt = ({ className }: P) => (
  <svg className={className} viewBox="0 0 40 60" aria-hidden="true">
    <path d="M24 2 4 34h14l-4 24 22-34H22z" fill="#FF723B" />
  </svg>
);

/* floating line drawings for the menu */
export const floats = [
  // megaphone
  <svg key="m" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M8 26v12h8l22 12V14L16 26z" /><path d="M16 38l4 14h7l-3-12M46 24c3 2 3 14 0 16M51 19c6 5 6 21 0 26" strokeLinecap="round" /></svg>,
  // lightning
  <svg key="b" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M36 4 12 36h16l-4 24 28-34H34z" /></svg>,
  // sunglasses
  <svg key="g" viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="16" cy="22" r="12" /><circle cx="48" cy="22" r="12" /><path d="M28 18c3-3 5-3 8 0M4 14l-2-2M60 14l2-2" strokeLinecap="round" /></svg>,
  // star burst
  <svg key="s" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M32 4l6 18 18-6-12 15 15 11-19 1 2 19-12-15-12 15 2-19-19-1 15-11L4 16l18 6z" /></svg>,
  // paw
  <svg key="p" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2"><ellipse cx="32" cy="42" rx="13" ry="11" /><ellipse cx="15" cy="26" rx="5" ry="7" /><ellipse cx="26" cy="16" rx="5" ry="7" /><ellipse cx="38" cy="16" rx="5" ry="7" /><ellipse cx="49" cy="26" rx="5" ry="7" /></svg>,
  // camera
  <svg key="c" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M6 20h12l5-7h18l5 7h12v32H6z" /><circle cx="32" cy="35" r="10" /></svg>,
  // pen nib
  <svg key="n" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M32 4 50 30 40 58H24L14 30z" /><circle cx="32" cy="32" r="4" /><path d="M32 4v24" /></svg>,
  // heart
  <svg key="h" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M32 54S8 40 8 22c0-8 6-13 12-13 6 0 10 4 12 8 2-4 6-8 12-8 6 0 12 5 12 13 0 18-24 32-24 32z" /></svg>,
];

export const principleIcons = [
  floats[3], floats[1], floats[2], floats[7], floats[0], floats[4],
];
