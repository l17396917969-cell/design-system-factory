export const motionTokens = {
  tier: "rich" as const,
  duration: { fast: "200ms", normal: "300ms", slow: "500ms" },
  ease: { default: [0.25, 0.1, 0.25, 1] as number[], spring: { stiffness: 160, damping: 20 } },
  stagger: { maxElements: 5, delayPerItem: "80ms" },
  entrance: { y: 16, scale: 0.95, opacity: 0 },
  hover: { scale: 1.02, brightness: "hover:brightness-110", transition: "transition-all duration-200" },
  press: { scale: 0.95, transition: "active:scale-95 transition-transform duration-150" },
  reducedMotion: { entranceDuration: "0ms", staggerDelay: "0ms", disableSpring: true },
};
