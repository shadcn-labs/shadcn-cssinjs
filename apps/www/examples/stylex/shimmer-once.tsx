import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";

export default function ShimmerOnce() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <details className="group text-center">
        <summary className="cursor-pointer">Play one sweep</summary>
        <div className="mt-2 hidden group-open:block">
          <p {...stylex.props(shimmer.base, shimmer.once)}>
            Generating response…
          </p>
        </div>
      </details>
      <p {...stylex.props(shimmer.base, shimmer.none)}>Shimmer disabled</p>
    </div>
  );
}
