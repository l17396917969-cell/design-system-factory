export const motionTokens = {
  tier: "minimal" as const,
  duration: { fast: "100ms", normal: "150ms", slow: "200ms" },
  ease: { default: [0.25, 0.1, 0.25, 1] as number[], spring: { stiffness: 300, damping: 26 } },
  stagger: { maxElements: 0, delayPerItem: "0ms" },
  entrance: { y: 4, scale: 1, opacity: 0 },
  hover: { scale: 1, brightness: "none", transition: "transition-colors duration-100" },
  press: { scale: 0.99, transition: "active:scale-[0.99] duration-75" },
  reducedMotion: { entranceDuration: "0ms", staggerDelay: "0ms", disableSpring: true },
};
