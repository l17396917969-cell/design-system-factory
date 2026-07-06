export const motionTokens = {
  tier: "none" as const,
  duration: { fast: "0ms", normal: "0ms", slow: "0ms" },
  ease: { default: [0, 0, 1, 1] as number[], spring: { stiffness: 0, damping: 0 } },
  stagger: { maxElements: 0, delayPerItem: "0ms" },
  entrance: { y: 0, scale: 1, opacity: 1 },
  hover: { scale: 1, brightness: "none", transition: "none" },
  press: { scale: 1, transition: "none" },
  reducedMotion: { entranceDuration: "0ms", staggerDelay: "0ms", disableSpring: true },
};
