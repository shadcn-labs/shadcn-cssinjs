import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";

export default function ShimmerColor() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p {...stylex.props(shimmer.base, shimmer.color("var(--chart-1)"))}>
        Theme color
      </p>
      <p {...stylex.props(shimmer.base, shimmer.color("#378add"))}>
        Custom color
      </p>
      <p
        {...stylex.props(
          shimmer.base,
          shimmer.colorWithOpacity("var(--chart-1)", 60)
        )}
      >
        Theme color at 60% opacity
      </p>
    </div>
  );
}
