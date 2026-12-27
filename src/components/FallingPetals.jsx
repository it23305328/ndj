import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const PETALS = [
  { id: 1, left: "5%", size: 14, duration: 13, delay: 0, sway: 24, rotate: 45, color: "#E3CFA3" },
  { id: 2, left: "12%", size: 11, duration: 16, delay: 2.5, sway: -20, rotate: -30, color: "#7A5C22" },
  { id: 3, left: "19%", size: 15, duration: 14, delay: 5, sway: 30, rotate: 60, color: "#B48C43" },
  { id: 4, left: "27%", size: 12, duration: 17, delay: 1.2, sway: -26, rotate: 20, color: "#E3CFA3" },
  { id: 5, left: "34%", size: 14, duration: 12.5, delay: 3.8, sway: 22, rotate: -45, color: "#7A5C22" },
  { id: 6, left: "42%", size: 10, duration: 15.5, delay: 6.5, sway: -18, rotate: 75, color: "#B48C43" },
  { id: 7, left: "50%", size: 15, duration: 13.5, delay: 0.8, sway: 28, rotate: -20, color: "#E3CFA3" },
  { id: 8, left: "58%", size: 12, duration: 16.5, delay: 4.2, sway: -24, rotate: 50, color: "#7A5C22" },
  { id: 9, left: "66%", size: 14, duration: 14.5, delay: 2.0, sway: 20, rotate: -60, color: "#B48C43" },
  { id: 10, left: "73%", size: 11, duration: 18, delay: 7.0, sway: -30, rotate: 35, color: "#E3CFA3" },
  { id: 11, left: "81%", size: 15, duration: 13, delay: 3.1, sway: 25, rotate: -35, color: "#7A5C22" },
  { id: 12, left: "88%", size: 12, duration: 15, delay: 5.8, sway: -22, rotate: 40, color: "#B48C43" },
  { id: 13, left: "94%", size: 13, duration: 16, delay: 1.5, sway: 18, rotate: -50, color: "#E3CFA3" },
];

export default function FallingPetals() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: "-8vh", x: 0, opacity: 0, rotate: petal.rotate }}
          animate={{
            y: "108vh",
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4, 0],
            opacity: [0, 0.55, 0.55, 0.45, 0],
            rotate: [petal.rotate, petal.rotate + 140, petal.rotate + 260],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: petal.left,
            top: 0,
            width: petal.size,
            height: petal.size * 1.35,
          }}
        >
          <svg viewBox="0 0 20 28" fill="none" className="w-full h-full">
            <path
              d="M10 1C5 7 2 14 4 21C5.5 25 8 27 10 27C12 27 14.5 25 16 21C18 14 15 7 10 1Z"
              fill={petal.color}
              fillOpacity="0.45"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
