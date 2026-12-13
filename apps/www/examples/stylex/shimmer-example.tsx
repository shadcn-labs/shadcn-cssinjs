import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";

export default function ShimmerExample() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p {...stylex.props(shimmer.base)}>Generating response…</p>
      <p {...stylex.props(shimmer.base, shimmer.reverse)}>Reverse sweep</p>
      <p dir="rtl" lang="ar" {...stylex.props(shimmer.base)}>
        جارٍ إنشاء الرد…
      </p>
    </div>
  );
}
