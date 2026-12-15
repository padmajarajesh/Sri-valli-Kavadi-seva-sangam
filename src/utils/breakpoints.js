// Mirrors the breakpoints documented in src/styles/variables.css.
// Mobile first: each value is a min-width in pixels.
export const BREAKPOINTS = {
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
};

export const mediaUp = (key) => `(min-width: ${BREAKPOINTS[key]}px)`;
