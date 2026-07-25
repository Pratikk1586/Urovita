import React from "react";
import { motion } from "framer-motion";
import { ORGAN_PATHS } from "../../lib/constants";
import { OrganProps } from "../../types/urinary-system";

export function Veins({ hoveredOrgan, setHoveredOrgan, onClick }: OrganProps) {
  const isHovered = hoveredOrgan === "veins";

  return (
    <motion.g
      id="veins"
      className="cursor-pointer"
      onHoverStart={() => setHoveredOrgan("veins")}
      onHoverEnd={() => setHoveredOrgan(null)}
      onClick={() => onClick && onClick("veins")}
      whileHover={{ filter: "brightness(1.15)" }}
      transition={{ duration: 0.2 }}
    >
      {/* Background glow on hover */}
      {isHovered && (
        <g opacity="0.5" filter="url(#med-glow)">
          <path d={ORGAN_PATHS.venaCava} fill="#2D7FF9" />
          <path d={ORGAN_PATHS.leftRenalVein} fill="#2D7FF9" />
          <path d={ORGAN_PATHS.rightRenalVein} fill="#2D7FF9" />
        </g>
      )}

      {/* Main Inferior Vena Cava vessel */}
      <path
        d={ORGAN_PATHS.venaCava}
        fill="url(#veins-grad)"
        filter="url(#organ-shadow)"
      />

      {/* Left Renal Vein (usually crosses over the aorta) */}
      <path
        d={ORGAN_PATHS.leftRenalVein}
        fill="url(#veins-grad)"
      />

      {/* Right Renal Vein */}
      <path
        d={ORGAN_PATHS.rightRenalVein}
        fill="url(#veins-grad)"
      />

      {/* Subtle venous flow overlay */}
      <motion.path
        d={ORGAN_PATHS.venaCava}
        fill="#FFFFFF"
        opacity="0.08"
        animate={{ opacity: [0.03, 0.12, 0.03] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.g>
  );
}
