import React from "react";
import { motion } from "framer-motion";
import { ORGAN_PATHS } from "../../lib/constants";
import { OrganProps } from "../../types/urinary-system";

export function Ureters({ hoveredOrgan, setHoveredOrgan, onClick }: OrganProps) {
  const isHovered = hoveredOrgan === "ureters";

  return (
    <motion.g
      id="ureters"
      className="cursor-pointer"
      onHoverStart={() => setHoveredOrgan("ureters")}
      onHoverEnd={() => setHoveredOrgan(null)}
      onClick={() => onClick && onClick("ureters")}
      whileHover={{ filter: "brightness(1.15)" }}
      transition={{ duration: 0.2 }}
    >
      {/* Glow on hover */}
      {isHovered && (
        <g opacity="0.45" filter="url(#med-glow)">
          <path
            d={ORGAN_PATHS.leftUreter}
            fill="none"
            stroke="#F472B6"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={ORGAN_PATHS.rightUreter}
            fill="none"
            stroke="#F472B6"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Left Ureter Base */}
      <path
        d={ORGAN_PATHS.leftUreter}
        fill="none"
        stroke="url(#ureter-grad)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Right Ureter Base */}
      <path
        d={ORGAN_PATHS.rightUreter}
        fill="none"
        stroke="url(#ureter-grad)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Left Ureter Flow Overlay (Urine drop movement) */}
      <path
        d={ORGAN_PATHS.leftUreter}
        fill="none"
        stroke="url(#flow-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        className="ureter-flow"
      />

      {/* Right Ureter Flow Overlay */}
      <path
        d={ORGAN_PATHS.rightUreter}
        fill="none"
        stroke="url(#flow-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        className="ureter-flow"
      />
    </motion.g>
  );
}
