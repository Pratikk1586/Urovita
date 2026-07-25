import React from "react";
import { motion } from "framer-motion";
import { ORGAN_PATHS } from "../../lib/constants";
import { OrganProps } from "../../types/urinary-system";

export function RightKidney({ hoveredOrgan, setHoveredOrgan, onClick }: OrganProps) {
  const isHovered = hoveredOrgan === "kidney-right";

  return (
    <motion.g
      id="right-kidney"
      className="cursor-pointer"
      onHoverStart={() => setHoveredOrgan("kidney-right")}
      onHoverEnd={() => setHoveredOrgan(null)}
      onClick={() => onClick && onClick("kidney-right")}
      style={{ transformOrigin: "345px 200px" }}
      whileHover={{ scale: 1.06, filter: "brightness(1.1)" }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    >
      {/* Glow effect on hover */}
      {isHovered && (
        <path
          d={ORGAN_PATHS.rightKidney}
          fill="#F66A73"
          opacity="0.4"
          filter="url(#med-glow)"
        />
      )}

      {/* Base Kidney organ */}
      <path
        d={ORGAN_PATHS.rightKidney}
        fill="url(#kidney-grad)"
        filter="url(#organ-shadow)"
      />

      {/* Internal Shadow for 3D depth */}
      <path
        d={ORGAN_PATHS.rightKidneyShadow}
        stroke="#4A0E17"
        strokeWidth="3.5"
        fill="none"
        opacity="0.35"
        strokeLinecap="round"
      />

      {/* Outer edge highlight for glossy reflections */}
      <path
        d={ORGAN_PATHS.rightKidneyHighlight}
        stroke="url(#organ-highlight)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        className="glow-highlight"
      />

      {/* Inner vascular hilum point glow */}
      <circle cx="320" cy="200" r="6" fill="#F87171" opacity="0.8" filter="url(#med-glow)" />
    </motion.g>
  );
}
