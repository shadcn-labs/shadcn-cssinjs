import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";

export default function ShimmerDuration() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p {...stylex.props(shimmer.base, shimmer.duration(800))}>800 ms sweep</p>
      <p {...stylex.props(shimmer.base, shimmer.duration(3000))}>
        3000 ms sweep
      </p>
    </div>
  );
}
