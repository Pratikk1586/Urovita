import React from "react";

export function SVGDefs() {
  return (
    <defs>
      {/* Glow Filter */}
      <filter id="med-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="15" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Intimate shadow for kidneys and organs */}
      <filter id="organ-shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0A1B3D" floodOpacity="0.18" />
      </filter>

      <filter id="glass-blur" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="8" result="blur" />
      </filter>

      {/* Kidney Gradients */}
      <linearGradient id="kidney-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F66A73" />
        <stop offset="60%" stopColor="#C63D4A" />
        <stop offset="100%" stopColor="#8E232F" />
      </linearGradient>

      {/* Veins Gradient (Blue) */}
      <linearGradient id="veins-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="40%" stopColor="#2D7FF9" />
        <stop offset="100%" stopColor="#0F3E9E" />
      </linearGradient>

      {/* Arteries Gradient (Bright Red) */}
      <linearGradient id="arteries-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F87171" />
        <stop offset="40%" stopColor="#D53947" />
        <stop offset="100%" stopColor="#991B1B" />
      </linearGradient>

      {/* Bladder Gradient (Pinkish Orange) */}
      <linearGradient id="bladder-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="50%" stopColor="#F43F5E" />
        <stop offset="100%" stopColor="#BE123C" />
      </linearGradient>

      {/* Ureters Gradient */}
      <linearGradient id="ureter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FED7AA" />
        <stop offset="50%" stopColor="#F472B6" />
        <stop offset="100%" stopColor="#DB2777" />
      </linearGradient>

      {/* Flowing Dash Gradient */}
      <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#60A5FA" stopOpacity="1" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>

      {/* Glass Ring Gradient */}
      <linearGradient id="glass-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EAF2FC" stopOpacity="0.4" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#1D5FD6" stopOpacity="0.25" />
      </linearGradient>

      {/* Radial Blue Glow behind the system */}
      <radialGradient id="bg-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#42B8FF" stopOpacity="0.4" />
        <stop offset="40%" stopColor="#1D5FD6" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#1D5FD6" stopOpacity="0" />
      </radialGradient>
      
      {/* Radial Glow on Organs */}
      <radialGradient id="organ-highlight" cx="30%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
