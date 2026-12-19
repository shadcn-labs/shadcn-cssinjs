import * as stylex from "@stylexjs/stylex";

const sweep = stylex.keyframes({
  from: { backgroundPosition: "100% 0" },
  to: { backgroundPosition: "0 0" },
});

const supportsShimmer =
  "@supports ((background-clip: text) or (-webkit-background-clip: text)) and (color: color-mix(in oklch, red, transparent)) and (color: oklch(from red l c h))";

const spread = "var(--shimmer-spread, calc(3ch + 40px))";
const highlight = "var(--shimmer-color, var(--shimmer-default-color))";
const edge = `color-mix(in oklch, ${highlight}, currentColor)`;
const gradient = `linear-gradient(
  calc(90deg + var(--shimmer-angle, 20deg)),
  currentColor calc(50% - ${spread}),
  ${edge} calc(50% - ${spread} / 2),
  ${highlight} 50%,
  ${edge} calc(50% + ${spread} / 2),
  currentColor calc(50% + ${spread})
)`;

export const shimmerBase = stylex.create({
  text: {
    "--shimmer-default-color": {
      ":is(.dark, .dark *)":
        "oklch(from currentColor max(0.8, calc(l + 0.4)) c h / calc(alpha + 0.4))",
      default: "oklch(from currentColor l c h / calc(alpha * 0.2))",
    },
    "@media (prefers-reduced-motion: no-preference)": {
      [supportsShimmer]: {
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "var(--shimmer-text-fill, transparent)",
        animationDuration: "var(--shimmer-duration, 2s)",
        animationIterationCount: "var(--shimmer-iterations, infinite)",
        animationName: `var(--shimmer-animation, ${sweep})`,
        animationTimingFunction: "linear",
        backgroundClip: "text",
        backgroundImage: `var(--shimmer-image, ${gradient})`,
        backgroundPosition: "0 0",
        backgroundRepeat: "no-repeat",
        backgroundSize: `calc(200% + ${spread} * 2) 100%`,
      },
    },
    animationDirection: {
      ":dir(rtl)": "var(--shimmer-direction-rtl, reverse)",
      default: "var(--shimmer-direction, normal)",
    },
  },
});
