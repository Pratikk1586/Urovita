import React from "react";
import { motion } from "framer-motion";

export function GlassRing() {
  return (
    <g id="glass-ring-group">
      {/* Soft background blue blur blob inside the ring */}
      <circle
        cx="250"
        cy="250"
        r="190"
        fill="url(#bg-glow)"
        className="animate-pulse-slow"
      />

      {/* Main Glass Circle plate */}
      <circle
        cx="250"
        cy="250"
        r="210"
        fill="rgba(255, 255, 255, 0.03)"
        stroke="url(#glass-ring-grad)"
        strokeWidth="2"
        filter="url(#organ-shadow)"
      />

      {/* Outer border highlight reflection */}
      <circle
        cx="250"
        cy="250"
        r="210.5"
        fill="none"
        stroke="rgba(255, 255, 255, 0.15)"
        strokeWidth="1"
      />

      {/* Top crescent glass glare reflection */}
      <path
        d="M 101.5,140 A 210,210 0 0,1 398.5,140 A 206,206 0 0,0 101.5,140 Z"
        fill="url(#organ-highlight)"
        opacity="0.6"
        pointerEvents="none"
      />

      {/* Dynamic light beams shining from the top-left */}
      <g opacity="0.25" className="light-ray">
        <polygon
          points="250,250 80,0 180,0"
          fill="url(#organ-highlight)"
        />
        <polygon
          points="250,250 220,0 340,0"
          fill="url(#organ-highlight)"
        />
      </g>
    </g>
  );
}
