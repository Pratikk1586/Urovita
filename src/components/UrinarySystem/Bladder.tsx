import React from "react";
import { motion } from "framer-motion";
import { ORGAN_PATHS } from "../../lib/constants";
import { OrganProps } from "../../types/urinary-system";

export function Bladder({ hoveredOrgan, setHoveredOrgan, onClick }: OrganProps) {
  const isHovered = hoveredOrgan === "bladder";

  return (
    <motion.g
      id="bladder"
      className="cursor-pointer"
      onHoverStart={() => setHoveredOrgan("bladder")}
      onHoverEnd={() => setHoveredOrgan(null)}
      onClick={() => onClick && onClick("bladder")}
      style={{ transformOrigin: "250px 395px" }}
      whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    >
      {/* Glow on hover */}
      {isHovered && (
        <path
          d={ORGAN_PATHS.bladder}
          fill="#F43F5E"
          opacity="0.45"
          filter="url(#med-glow)"
        />
      )}

      {/* Urethra (anatomical continuation of bladder) */}
      <path
        d={ORGAN_PATHS.urethra}
        fill="url(#bladder-grad)"
        filter="url(#organ-shadow)"
      />

      {/* Main Bladder body */}
      <path
        d={ORGAN_PATHS.bladder}
        fill="url(#bladder-grad)"
        filter="url(#organ-shadow)"
      />

      {/* Inner shadow overlay for depth */}
      <path
        d={ORGAN_PATHS.bladderShadow}
        stroke="#4C0519"
        strokeWidth="3.5"
        fill="none"
        opacity="0.3"
        strokeLinecap="round"
      />

      {/* Top glossy highlight */}
      <path
        d={ORGAN_PATHS.bladderHighlight}
        stroke="url(#organ-highlight)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        className="glow-highlight"
      />

      {/* Central glow point inside bladder */}
      <circle cx="250" cy="390" r="5" fill="#FDA4AF" opacity="0.75" filter="url(#med-glow)" />
    </motion.g>
  );
}
