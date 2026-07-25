import { useMemo } from "react";
import { FLOAT_DURATION, FLOAT_Y_SWAY } from "../lib/constants";

export function useFloating(delay: number = 0, customSwayY: number = FLOAT_Y_SWAY) {
  return useMemo(() => {
    return {
      animate: {
        y: [-customSwayY, customSwayY, -customSwayY],
        rotate: [-0.6, 0.6, -0.6],
      },
      transition: {
        duration: FLOAT_DURATION,
        ease: "easeInOut" as const,
        repeat: Infinity,
        repeatType: "mirror" as const,
        delay,
      }
    };
  }, [delay, customSwayY]);
}
