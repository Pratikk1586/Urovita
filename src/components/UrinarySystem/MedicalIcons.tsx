import React from "react";
import { motion } from "framer-motion";

interface BadgeProps {
  cx: number;
  cy: number;
  delay: number;
  duration: number;
  children: React.ReactNode;
}

function FloatingBadge({ cx, cy, delay, duration, children }: BadgeProps) {
  return (
    <motion.g
      style={{ transformOrigin: `${cx}px ${cy}px` }}
      animate={{
        y: [-6, 6, -6],
        rotate: [-3, 3, -3]
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
    >
      {/* Outer Glow */}
      <circle
        cx={cx}
        cy={cy}
        r={22}
        fill="#1D5FD6"
        opacity="0.08"
        filter="url(#med-glow)"
      />
      {/* Glass Backing */}
      <circle
        cx={cx}
        cy={cy}
        r={20}
        fill="rgba(255, 255, 255, 0.7)"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="1.5"
        filter="url(#organ-shadow)"
      />
      {/* Gloss reflection inside the badge */}
      <path
        d={`M ${cx - 17},${cy - 8} A 20,20 0 0,1 ${cx + 17},${cy - 8} A 18,18 0 0,0 ${cx - 17},${cy - 8} Z`}
        fill="url(#organ-highlight)"
        opacity="0.5"
        pointerEvents="none"
      />
      {/* Icon Graphic */}
      <g transform={`translate(${cx - 10}, ${cy - 10})`} className="text-brand-blue">
        {children}
      </g>
    </motion.g>
  );
}

export function MedicalIcons() {
  return (
    <g id="medical-badges">
      {/* 1. Kidney/Activity Icon - Top Left */}
      <FloatingBadge cx={50} cy={95} delay={0} duration={6}>
        <path
          d="M 3,10 L 6,10 L 8,17 L 12,3 L 15,13 L 17,10 L 20,10"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </FloatingBadge>

      {/* 2. Shield Icon - Top Right */}
      <FloatingBadge cx={450} cy={95} delay={1.2} duration={7}>
        <path
          d="M 10,2 S 17,4 17,8 C 17,13 14,17 10,18.5 C 6,17 3,13 3,8 C 3,4 10,2 10,2 Z"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </FloatingBadge>

      {/* 3. Laser/Zap Icon - Mid Left */}
      <FloatingBadge cx={25} cy={235} delay={0.6} duration={6.5}>
        <polygon
          points="11,1 2,11 10,11 9,19 18,9 10,9 11,1"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </FloatingBadge>

      {/* 4. Doctor Icon - Mid Right */}
      <FloatingBadge cx={475} cy={235} delay={1.8} duration={5.5}>
        {/* Head */}
        <circle cx="10" cy="6" r="3" fill="none" stroke="#1D5FD6" strokeWidth="2" />
        {/* Shoulders */}
        <path
          d="M 3,17 A 7,7 0 0,1 17,17"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Doctor Stethoscope/Chest cross detail */}
        <path d="M 10,9 L 10,12" stroke="#1D5FD6" strokeWidth="1.5" />
      </FloatingBadge>

      {/* 5. Heart/Prostate Icon - Bottom Left */}
      <FloatingBadge cx={75} cy={385} delay={0.9} duration={7.5}>
        <path
          d="M 10,17 L 9,16 C 4.5,12 1.5,9.5 1.5,6 C 1.5,3.2 3.7,1 6.5,1 C 8.1,1 9.6,1.8 10,3 C 10.4,1.8 11.9,1 13.5,1 C 16.3,1 18.5,3.2 18.5,6 C 18.5,9.5 15.5,12 11,16 Z"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </FloatingBadge>

      {/* 6. Hospital/Emergency Cross Icon - Bottom Right */}
      <FloatingBadge cx={425} cy={385} delay={2.1} duration={6.8}>
        {/* Cross shape */}
        <path
          d="M 10,3 L 10,17 M 3,10 L 17,10"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Surrounding ring */}
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          stroke="#1D5FD6"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      </FloatingBadge>
    </g>
  );
}
