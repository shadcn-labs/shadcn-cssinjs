import * as stylex from "@stylexjs/stylex";

import { shimmer } from "@/registry/bases/stylex/lib/shimmer.stylex";
import { Spinner } from "@/registry/bases/stylex/ui/spinner";

export default function ShimmerMarker() {
  return (
    <output className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner aria-hidden="true" />
      <span {...stylex.props(shimmer.base)}>Thinking…</span>
    </output>
  );
}
