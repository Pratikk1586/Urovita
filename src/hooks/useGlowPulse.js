import { useMemo } from "react";
import { GLOW_DURATION } from "../lib/constants";

export function useGlowPulse(delay = 0) {
  return useMemo(() => {
    return {
      animate: {
        opacity: [0.2, 0.45, 0.2],
        scale: [0.96, 1.04, 0.96]
      },
      transition: {
        duration: GLOW_DURATION,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
        delay,
      }
    };
  }, [delay]);
}
