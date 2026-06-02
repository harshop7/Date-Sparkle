import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";

type Props = {
  onYes: () => void;
};

export default function Step1Invite({ onYes }: Props) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNo = useCallback(() => {
    setNoCount((c) => {
      const newCount = c + 1;
      const rangeX = Math.min(160 + newCount * 10, 320);
      const rangeY = Math.min(60 + newCount * 8, 200);
      const x = (Math.random() - 0.5) * rangeX * 2;
      const y = (Math.random() - 0.5) * rangeY * 2;
      setNoPos({ x, y });
      return newCount;
    });
  }, []);

  const noMessages = [
    "No 🙈",
    "Nope! 😅",
    "Try again! 🙈",
    "Keep trying!",
    "Almost... not.",
    "Hehe, no! 💨",
    "Can't catch me!",
    "Psych! 😜",
    "Nice try 😂",
  ];

  const noLabel = noMessages[Math.min(noCount, noMessages.length - 1)];
  const showNo = noCount < 10;

  return (
    <div className="flex flex-col items-center text-center select-none px-4">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, duration: 0.4 }}
        className="text-7xl mb-5"
      >
        💌
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 leading-tight"
        style={{
          fontFamily: "Georgia, serif",
          background: "linear-gradient(135deg, #c4365a 0%, #e05c84 50%, #f08ca8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Will you go on a date with me?
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-lg text-pink-400 mb-10 font-medium"
      >
        I promise it'll be magical ✨
      </motion.p>

      <div
        ref={containerRef}
        className="relative flex flex-col items-center"
        style={{ height: 140 }}
      >
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 300, damping: 22 }}
          whileHover={{ scale: 1.08, boxShadow: "0 8px 30px rgba(196, 54, 90, 0.45)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onYes}
          className="px-10 py-4 text-xl font-semibold text-white rounded-full cursor-pointer border-0 outline-none"
          style={{
            background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)",
            boxShadow: "0 4px 20px rgba(196, 54, 90, 0.35)",
          }}
        >
          YES 💕
        </motion.button>

        {showNo && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              x: noPos.x,
              y: noPos.y,
            }}
            transition={{
              scale: { delay: 0.35, type: "spring", stiffness: 300, damping: 22 },
              opacity: { delay: 0.35, duration: 0.3 },
              x: { type: "spring", stiffness: 450, damping: 28 },
              y: { type: "spring", stiffness: 450, damping: 28 },
            }}
            onHoverStart={moveNo}
            onTouchStart={(e) => { e.preventDefault(); moveNo(); }}
            onClick={(e) => { e.preventDefault(); moveNo(); }}
            className="absolute px-7 py-3 text-base font-medium text-pink-500 rounded-full border-2 border-pink-200 bg-white/90 backdrop-blur-sm cursor-pointer outline-none whitespace-nowrap"
            style={{ top: 70 }}
          >
            {noLabel}
          </motion.button>
        )}
      </div>

      {!showNo && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-pink-400 text-sm italic"
        >
          The No button gave up! Just press YES 😄
        </motion.p>
      )}
    </div>
  );
}
