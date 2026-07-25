import { useMemo } from "react";
import { FLOAT_DURATION, FLOAT_Y_SWAY } from "../lib/constants";

export function useFloating(delay = 0, customSwayY = FLOAT_Y_SWAY) {
  return useMemo(() => {
    return {
      animate: {
        y: [-customSwayY, customSwayY, -customSwayY],
        rotate: [-0.6, 0.6, -0.6],
      },
      transition: {
        duration: FLOAT_DURATION,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
        delay,
      }
    };
  }, [delay, customSwayY]);
}
