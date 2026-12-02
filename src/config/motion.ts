/**
 * Motion tokens mirrored from src/styles/tokens.css for use in JS animation
 * libraries (GSAP, Motion). Keep both files in sync.
 */
export const motionTokens = {
  duration: {
    fast: 0.15,
    base: 0.28,
    slow: 0.6,
    ambient: 40, // long, slow loops (orbit diagram)
  },
  ease: {
    outQuart: [0.25, 1, 0.5, 1] as const,
    inOutQuart: [0.76, 0, 0.24, 1] as const,
    gsapOut: "power3.out",
    gsapInOut: "power2.inOut",
  },
  reveal: {
    distance: 16, // px
    stagger: 0.06,
  },
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";
