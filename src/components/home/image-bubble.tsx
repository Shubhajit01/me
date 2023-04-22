import { Motion } from "@motionone/solid";
import { spring } from "motion";

import type { ParentProps } from "solid-js";

type ImageBubbleProps = ParentProps;

export default function ImageBubble({ children }: ImageBubbleProps) {
  return (
    <Motion
      class="inline-block"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ easing: spring({ stiffness: 250 }) }}
    >
      {children}
    </Motion>
  );
}
