import { useMemo } from "react";
import { RIPPLE_INTERVAL } from "../lib/constants";

export function useRipple(delay: number) {
  return useMemo(() => {
    return {
      initial: { scale: 0.1, opacity: 0 },
      animate: {
        scale: [0.1, 1.2],
        opacity: [0.75, 0],
      },
      transition: {
        duration: (RIPPLE_INTERVAL * 3) / 1000, // 7.5s total animation life
        ease: "easeOut" as const,
        repeat: Infinity,
        delay,
      }
    };
  }, [delay]);
}
