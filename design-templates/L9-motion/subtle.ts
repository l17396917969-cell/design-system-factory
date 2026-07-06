// L9 动效 · Subtle 档位
// /design-lock 选择此档时 → 复制为 lib/motion-tokens.ts

export const motionTokens = {
  tier: "subtle" as const,

  duration: {
    fast: "150ms",
    normal: "250ms",
    slow: "400ms",
  },

  ease: {
    default: [0.25, 0.1, 0.25, 1] as number[],
    spring: { stiffness: 200, damping: 22 },
  },

  stagger: {
    maxElements: 3,
    delayPerItem: "70ms",
  },

  entrance: {
    y: 12,
    scale: 0.97,
    opacity: 0,
  },

  hover: {
    scale: 1.0,
    brightness: "hover:brightness-105",
    transition: "transition-colors duration-150",
  },

  press: {
    scale: 0.97,
    transition: "active:scale-[0.97] transition-transform duration-100",
  },

  reducedMotion: {
    entranceDuration: "0ms",
    staggerDelay: "0ms",
    disableSpring: true,
  },
};
