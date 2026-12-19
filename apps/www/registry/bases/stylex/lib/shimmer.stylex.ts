import * as stylex from "@stylexjs/stylex";

import { shimmerBase } from "./shimmer.css";

const variants = stylex.create({
  angle: (degrees: number) => ({
    "--shimmer-angle": `${degrees}deg`,
  }),
  color: (value: string) => ({
    "--shimmer-color": value,
  }),
  colorWithOpacity: (value: string, percent: number) => ({
    "--shimmer-color": `color-mix(in oklch, ${value} ${percent}%, transparent)`,
  }),
  duration: (milliseconds: number) => ({
    "--shimmer-duration": `${milliseconds}ms`,
  }),
  none: {
    "--shimmer-animation": "none",
    "--shimmer-image": "none",
    "--shimmer-text-fill": "currentColor",
  },
  once: {
    "--shimmer-iterations": "1",
  },
  reverse: {
    "--shimmer-direction": "reverse",
    "--shimmer-direction-rtl": "normal",
  },
  spread: (value: string) => ({
    "--shimmer-spread": value,
  }),
  spreadSteps: (steps: number) => ({
    "--shimmer-spread": `calc(var(--spacing, 0.25rem) * ${steps})`,
  }),
});

export const shimmer = { base: shimmerBase.text, ...variants };
