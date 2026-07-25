import React from "react";
import { motion } from "framer-motion";
import { useRipple } from "../../hooks/useRipple";

export function WaterRipple() {
  // 3 staggered ripples using the 7.5s animation config
  const ripple1 = useRipple(0);
  const ripple2 = useRipple(2.5);
  const ripple3 = useRipple(5.0);

  return (
    <g id="water-ripples" pointerEvents="none">
      {/* Ripple 1 */}
      <motion.circle
        cx="250"
        cy="395"
        r="110"
        fill="none"
        stroke="#42B8FF"
        strokeWidth="1.5"
        style={{ transformOrigin: "250px 395px" }}
        {...ripple1}
      />

      {/* Ripple 2 */}
      <motion.circle
        cx="250"
        cy="395"
        r="110"
        fill="none"
        stroke="#60A5FA"
        strokeWidth="1.5"
        style={{ transformOrigin: "250px 395px" }}
        {...ripple2}
      />

      {/* Ripple 3 */}
      <motion.circle
        cx="250"
        cy="395"
        r="110"
        fill="none"
        stroke="#1D5FD6"
        strokeWidth="1"
        style={{ transformOrigin: "250px 395px" }}
        {...ripple3}
      />
    </g>
  );
}
