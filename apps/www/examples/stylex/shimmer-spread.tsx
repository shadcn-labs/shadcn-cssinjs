import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";

export default function ShimmerSpread() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p {...stylex.props(shimmer.base, shimmer.spreadSteps(6))}>
        Six spacing steps
      </p>
      <p {...stylex.props(shimmer.base, shimmer.spread("4rem"))}>4rem spread</p>
      <p {...stylex.props(shimmer.base, shimmer.angle(45))}>45° tilt</p>
    </div>
  );
}
