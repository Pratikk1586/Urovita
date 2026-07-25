import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SVGDefs } from "./SVGDefs";
import { GlassRing } from "./GlassRing";
import { LeftKidney } from "./LeftKidney";
import { RightKidney } from "./RightKidney";
import { Arteries } from "./Arteries";
import { Veins } from "./Veins";
import { Ureters } from "./Ureters";
import { Bladder } from "./Bladder";
import { WaterRipple } from "./WaterRipple";
import { FloatingParticles } from "./FloatingParticles";
import { MedicalIcons } from "./MedicalIcons";
import { useMouseParallax } from "../../hooks/useMouseParallax";
import { useFloating } from "../../hooks/useFloating";
import { OrganType } from "../../types/urinary-system";
import "../../styles/urinary-system.css";

export default function UrinarySystem() {
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganType>(null);
  
  // Parallax tilt from mouse tracking
  const { rotateX, rotateY, translateX, translateY } = useMouseParallax();

  // Floating idle animation
  const floatAnim = useFloating(0, 4);

  // Informative texts for hovered organs to elevate UX interactive premium feel
  const getOrganDetails = (organ: OrganType) => {
    switch (organ) {
      case "kidney-left":
        return {
          title: "Left Kidney",
          desc: "Filters metabolic waste products and excess fluid from blood to maintain electrolyte balance.",
          stat: "120ml/min Filtration"
        };
      case "kidney-right":
        return {
          title: "Right Kidney",
          desc: "Works in tandem with the left kidney to filter blood, manage blood pressure, and produce critical hormones.",
          stat: "Healthy Renal Function"
        };
      case "arteries":
        return {
          title: "Renal Artery",
          desc: "Branches off the abdominal aorta to supply oxygen-rich, unfiltered blood to the kidneys.",
          stat: "High-Pressure Inflow"
        };
      case "veins":
        return {
          title: "Renal Vein",
          desc: "Carries filtered, purified deoxygenated blood back to the inferior vena cava and heart.",
          stat: "Clean Blood Outflow"
        };
      case "ureters":
        return {
          title: "Ureters",
          desc: "Thick muscular tubes that use peristaltic contractions to propel urine from renal pelvis to the bladder.",
          stat: "Active Peristalsis"
        };
      case "bladder":
        return {
          title: "Urinary Bladder",
          desc: "A hollow, distensible muscular sac that safely stores urine until excretion is initiated.",
          stat: "400-600mL Storage Capacity"
        };
      default:
        return null;
    }
  };

  const details = getOrganDetails(hoveredOrgan);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative select-none">
      {/* Glow highlight blob in the deep background */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-brand-blue/10 blur-[90px] -z-10 pointer-events-none" />

      {/* Main SVG Container */}
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[460px] max-h-[460px] drop-shadow-2xl z-10"
        style={{ perspective: 1000 }}
      >
        <SVGDefs />

        {/* Mouse tilt + idle floating system */}
        <motion.g
          style={{
            rotateX,
            rotateY,
            x: translateX,
            y: translateY,
            transformStyle: "preserve-3d"
          }}
          animate={floatAnim.animate}
          transition={floatAnim.transition}
        >
          {/* 1. Backdrop Glass Circle Plate */}
          <GlassRing />

          {/* 2. Floating Background Particles */}
          <FloatingParticles />

          {/* 3. Concentric Water Ripples */}
          <WaterRipple />

          {/* 4. Biological Organs Layered */}
          {/* Blood Vessels */}
          <Veins hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />
          <Arteries hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />

          {/* Ureters */}
          <Ureters hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />

          {/* Bladder */}
          <Bladder hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />

          {/* Kidneys */}
          <LeftKidney hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />
          <RightKidney hoveredOrgan={hoveredOrgan} setHoveredOrgan={setHoveredOrgan} />
        </motion.g>

        {/* 5. Medical Icons - Rendered outside parallax group for flat float depth overlay */}
        <MedicalIcons />
      </motion.svg>

      {/* Floating Info Card (Glassmorphic details shown on hover) */}
      <div className="absolute bottom-[-16px] left-1/2 -translate-x-1/2 w-[85%] max-w-[280px] h-[72px] z-20 pointer-events-none">
        <AnimatePresence>
          {details ? (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="glass-panel p-3 rounded-2xl flex flex-col justify-center border border-white/60 shadow-lg text-center backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="font-extrabold text-[11px] uppercase tracking-wider text-brand-blue leading-none">
                  {details.title}
                </span>
                <span className="font-bold text-[9px] text-brand-textBody/70 bg-brand-skyTint px-1.5 py-0.5 rounded-full leading-none">
                  {details.stat}
                </span>
              </div>
              <p className="text-[10px] text-brand-textBody font-medium leading-normal line-clamp-2">
                {details.desc}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex items-center justify-center"
            >
              <span className="text-[10px] text-brand-textBody/50 font-bold uppercase tracking-wider">
                Hover organs to inspect
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
