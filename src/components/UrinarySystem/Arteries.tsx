import React from "react";
import { motion } from "framer-motion";
import { ORGAN_PATHS } from "../../lib/constants";
import { OrganProps } from "../../types/urinary-system";

export function Arteries({ hoveredOrgan, setHoveredOrgan, onClick }: OrganProps) {
  const isHovered = hoveredOrgan === "arteries";

  return (
    <motion.g
      id="arteries"
      className="cursor-pointer"
      onHoverStart={() => setHoveredOrgan("arteries")}
      onHoverEnd={() => setHoveredOrgan(null)}
      onClick={() => onClick && onClick("arteries")}
      whileHover={{ filter: "brightness(1.15)" }}
      transition={{ duration: 0.2 }}
    >
      {/* Background glow on hover */}
      {isHovered && (
        <g opacity="0.5" filter="url(#med-glow)">
          <path d={ORGAN_PATHS.aorta} fill="#D53947" />
          <path d={ORGAN_PATHS.leftRenalArtery} fill="#D53947" />
          <path d={ORGAN_PATHS.rightRenalArtery} fill="#D53947" />
        </g>
      )}

      {/* Main Aorta vessel */}
      <path
        d={ORGAN_PATHS.aorta}
        fill="url(#arteries-grad)"
        filter="url(#organ-shadow)"
      />

      {/* Left Renal Artery branching to the left kidney */}
      <path
        d={ORGAN_PATHS.leftRenalArtery}
        fill="url(#arteries-grad)"
      />

      {/* Right Renal Artery branching to the right kidney */}
      <path
        d={ORGAN_PATHS.rightRenalArtery}
        fill="url(#arteries-grad)"
      />

      {/* Subtle arterial pulse overlay */}
      <motion.path
        d={ORGAN_PATHS.aorta}
        fill="#FFFFFF"
        opacity="0.08"
        animate={{ opacity: [0.03, 0.15, 0.03] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.g>
  );
}
