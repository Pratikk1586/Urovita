import React, { useMemo } from "react";
import { motion } from "framer-motion";

export function FloatingParticles() {
  // Generate a static list of 18 premium glow particles to avoid unnecessary re-renders
  const particles = useMemo(() => {
    return [
      { id: 1, cx: 160, cy: 120, r: 2.5, duration: 8, delay: 0 },
      { id: 2, cx: 340, cy: 110, r: 3.5, duration: 10, delay: 0.5 },
      { id: 3, cx: 120, cy: 260, r: 2.0, duration: 7, delay: 1.2 },
      { id: 4, cx: 380, cy: 250, r: 3.0, duration: 9, delay: 0.8 },
      { id: 5, cx: 200, cy: 380, r: 4.0, duration: 11, delay: 0.2 },
      { id: 6, cx: 300, cy: 370, r: 2.5, duration: 8.5, delay: 1.5 },
      { id: 7, cx: 140, cy: 190, r: 3.0, duration: 9.5, delay: 2.1 },
      { id: 8, cx: 360, cy: 180, r: 2.0, duration: 6.5, delay: 0.7 },
      { id: 9, cx: 250, cy: 140, r: 3.5, duration: 10.5, delay: 1.0 },
      { id: 10, cx: 220, cy: 320, r: 2.5, duration: 7.5, delay: 1.8 },
      { id: 11, cx: 280, cy: 320, r: 2.0, duration: 8.0, delay: 2.3 },
      { id: 12, cx: 180, cy: 430, r: 3.0, duration: 9.0, delay: 0.4 },
      { id: 13, cx: 320, cy: 430, r: 2.5, duration: 11.0, delay: 1.1 },
      { id: 14, cx: 100, cy: 210, r: 3.5, duration: 8.2, delay: 2.6 },
      { id: 15, cx: 400, cy: 210, r: 2.0, duration: 7.1, delay: 0.3 }
    ];
  }, []);

  return (
    <g id="particles" pointerEvents="none">
      {particles.map((p) => (
        <motion.circle
          key={p.id}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill="#42B8FF"
          opacity="0.65"
          filter="url(#med-glow)"
          animate={{
            y: [-15, 15, -15],
            x: [-8, 8, -8],
            opacity: [0.35, 0.8, 0.35],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </g>
  );
}
