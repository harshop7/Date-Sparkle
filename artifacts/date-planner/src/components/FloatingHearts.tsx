import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Heart = {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

function generateHeart(id: number): Heart {
  return {
    id,
    x: Math.random() * 100,
    size: 12 + Math.random() * 22,
    duration: 7 + Math.random() * 8,
    delay: Math.random() * 5,
    opacity: 0.15 + Math.random() * 0.35,
  };
}

export default function FloatingHearts() {
  const [hearts] = useState<Heart[]>(() =>
    Array.from({ length: 18 }, (_, i) => generateHeart(i))
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.x}%`,
            bottom: "-60px",
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          animate={{
            y: [0, -(window.innerHeight + 80)],
            x: [0, Math.sin(heart.id * 1.2) * 40, Math.cos(heart.id * 0.8) * 30, 0],
            rotate: [-10, 10, -5, 10],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
            ease: "linear",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
