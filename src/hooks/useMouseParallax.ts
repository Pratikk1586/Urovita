import { useEffect } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";
import { PARALLAX_MAX_ROTATION } from "../lib/constants";

export function useMouseParallax() {
  // Motion values for normalized coordinates (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for interpolation
  const springConfig = { damping: 25, stiffness: 120, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map normalized mouse positions to 3D rotation degrees (max 5 degrees)
  const rotateY = useTransform(smoothX, [-1, 1], [-PARALLAX_MAX_ROTATION, PARALLAX_MAX_ROTATION]);
  const rotateX = useTransform(smoothY, [-1, 1], [PARALLAX_MAX_ROTATION, -PARALLAX_MAX_ROTATION]); // Inverted for natural tilt

  // Map to position displacement (subtle parallax shift)
  const translateX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const translateY = useTransform(smoothY, [-1, 1], [-12, 12]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      
      // Calculate cursor position relative to the center of the screen (-1 to 1)
      const x = (event.clientX / innerWidth) * 2 - 1;
      const y = (event.clientY / innerHeight) * 2 - 1;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return {
    rotateX,
    rotateY,
    translateX,
    translateY,
  };
}
