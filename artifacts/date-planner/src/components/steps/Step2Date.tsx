import { useState } from "react";
import { motion } from "framer-motion";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

type Props = {
  date: Date | null;
  time: string;
  onChange: (date: Date | null, time: string) => void;
  onNext: () => void;
};

const timeOptions = [
  { id: "Morning", label: "Morning", emoji: "☀️", sub: "Coffee & sunshine" },
  { id: "Afternoon", label: "Afternoon", emoji: "🌤️", sub: "Lunch & stroll" },
  { id: "Evening", label: "Evening", emoji: "🌙", sub: "Dinner & vibes" },
  { id: "Late Night", label: "Late Night", emoji: "✨", sub: "Drinks & stars" },
];

export default function Step2Date({ date, time, onChange, onNext }: Props) {
  const [localDate, setLocalDate] = useState<Date | undefined>(date ?? undefined);
  const [localTime, setLocalTime] = useState(time);

  const handleDate = (d: Date | undefined) => {
    setLocalDate(d);
    onChange(d ?? null, localTime);
  };

  const handleTime = (t: string) => {
    setLocalTime(t);
    onChange(localDate ?? null, t);
  };

  const canProceed = !!localDate && !!localTime;

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="text-5xl mb-4"
      >
        📅
      </motion.div>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="text-4xl sm:text-5xl font-bold mb-2 leading-tight"
        style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          background: "linear-gradient(135deg, #c4365a 0%, #e05c84 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        When should our date be?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-pink-400 mb-8 text-base"
      >
        Pick a date and a time that works for you
      </motion.p>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col md:flex-row gap-6 w-full items-start justify-center"
      >
        <div
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex-shrink-0"
          style={{ boxShadow: "0 4px 24px rgba(196, 54, 90, 0.10)" }}
        >
          <DayPicker
            mode="single"
            selected={localDate}
            onSelect={handleDate}
            disabled={{ before: new Date() }}
            styles={{
              day_button: {
                borderRadius: "50%",
                fontFamily: "'DM Sans', sans-serif",
              },
            }}
            classNames={{
              selected: "rdp-selected-pink",
              today: "rdp-today-pink",
            }}
            style={{ "--rdp-accent-color": "#e05c84", "--rdp-accent-background-color": "#fde4ee" } as React.CSSProperties}
          />
        </div>

        <div className="flex flex-col gap-3 w-full md:w-64">
          <p className="text-left text-sm font-semibold text-pink-600 mb-1 uppercase tracking-wide">What time?</p>
          {timeOptions.map((opt, i) => (
            <motion.button
              key={opt.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.35 + i * 0.07 }}
              onClick={() => handleTime(opt.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all cursor-pointer outline-none ${
                localTime === opt.id
                  ? "border-pink-400 bg-pink-50"
                  : "border-pink-100 bg-white/80 hover:border-pink-200 hover:bg-pink-50/50"
              }`}
              style={
                localTime === opt.id
                  ? { boxShadow: "0 0 0 3px rgba(224, 92, 132, 0.20), 0 2px 12px rgba(224, 92, 132, 0.15)" }
                  : {}
              }
            >
              <span className="text-2xl">{opt.emoji}</span>
              <div>
                <div className={`font-semibold text-sm ${localTime === opt.id ? "text-pink-600" : "text-gray-700"}`}>
                  {opt.label}
                </div>
                <div className="text-xs text-pink-300">{opt.sub}</div>
              </div>
              {localTime === opt.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-pink-500 text-sm font-bold"
                >
                  ✓
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: canProceed ? 1 : 0.4, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={canProceed ? { scale: 1.05, boxShadow: "0 8px 30px rgba(196, 54, 90, 0.4)" } : {}}
        whileTap={canProceed ? { scale: 0.97 } : {}}
        onClick={canProceed ? onNext : undefined}
        disabled={!canProceed}
        className="mt-8 px-10 py-4 text-lg font-semibold text-white rounded-full border-0 outline-none"
        style={{
          background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)",
          boxShadow: canProceed ? "0 4px 20px rgba(196, 54, 90, 0.35)" : "none",
          cursor: canProceed ? "pointer" : "not-allowed",
        }}
      >
        Next ✨
      </motion.button>
    </div>
  );
}
