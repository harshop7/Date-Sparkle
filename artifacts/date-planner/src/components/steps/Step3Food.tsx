import { motion } from "framer-motion";

type Props = {
  activity: string;
  onChange: (a: string) => void;
  onFinish: () => void;
};

const activities = [
  { id: "Pizza Night", emoji: "🍕", label: "Pizza Night" },
  { id: "Fancy Sushi", emoji: "🍣", label: "Fancy Sushi" },
  { id: "Burgers & Shakes", emoji: "🍔", label: "Burgers & Shakes" },
  { id: "Taco Tuesday", emoji: "🌮", label: "Taco Tuesday" },
  { id: "Cozy Italian", emoji: "🍝", label: "Cozy Italian" },
  { id: "Something Light", emoji: "🥗", label: "Something Light" },
  { id: "Coffee & Dessert", emoji: "☕", label: "Coffee & Dessert" },
  { id: "Ramen Vibes", emoji: "🍜", label: "Ramen Vibes" },
];

export default function Step3Food({ activity, onChange, onFinish }: Props) {
  const canProceed = !!activity;

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="text-5xl mb-4"
      >
        🍽️
      </motion.div>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-5xl font-bold mb-2 leading-tight"
        style={{
          fontFamily: "Georgia, serif",
          background: "linear-gradient(135deg, #c4365a 0%, #e05c84 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        What are you feeling?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-pink-400 mb-8 text-base"
      >
        Pick one that sounds delicious 💕
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mb-8"
      >
        {activities.map((act, i) => (
          <motion.button
            key={act.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300, damping: 25 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onChange(act.id)}
            className={`relative flex flex-col items-center gap-2 px-4 py-5 rounded-2xl border-2 cursor-pointer outline-none transition-all ${
              activity === act.id
                ? "border-pink-400 bg-pink-50"
                : "border-pink-100 bg-white/80 hover:border-pink-200"
            }`}
            style={
              activity === act.id
                ? { boxShadow: "0 0 0 3px rgba(224,92,132,0.20), 0 4px 16px rgba(224,92,132,0.18)" }
                : { boxShadow: "0 2px 8px rgba(196,54,90,0.06)" }
            }
          >
            <span className="text-3xl">{act.emoji}</span>
            <span
              className={`text-xs font-semibold leading-tight text-center ${
                activity === act.id ? "text-pink-600" : "text-gray-600"
              }`}
            >
              {act.label}
            </span>
            {activity === act.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: "linear-gradient(135deg, #e05c84, #c4365a)" }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: canProceed ? 1 : 0.4, y: 0 }}
        transition={{ delay: 0.75 }}
        whileHover={canProceed ? { scale: 1.05, boxShadow: "0 8px 30px rgba(196,54,90,0.4)" } : {}}
        whileTap={canProceed ? { scale: 0.97 } : {}}
        onClick={canProceed ? onFinish : undefined}
        disabled={!canProceed}
        className="px-12 py-4 text-lg font-semibold text-white rounded-full border-0 outline-none"
        style={{
          background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)",
          boxShadow: canProceed ? "0 4px 20px rgba(196,54,90,0.35)" : "none",
          cursor: canProceed ? "pointer" : "not-allowed",
        }}
      >
        Plan it! 💖
      </motion.button>
    </div>
  );
}
