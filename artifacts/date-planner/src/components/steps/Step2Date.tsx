import { useState } from "react";
import { motion } from "framer-motion";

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

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

function MiniCalendar({
  selected,
  onSelect,
}: {
  selected: Date | undefined;
  onSelect: (d: Date) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isSameDay = (d: Date, day: number) =>
    selected &&
    selected.getFullYear() === viewYear &&
    selected.getMonth() === viewMonth &&
    selected.getDate() === day;

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d < today;
  };

  return (
    <div className="bg-white/95 rounded-2xl p-5 select-none" style={{ boxShadow: "0 4px 24px rgba(196,54,90,0.10)", minWidth: 280 }}>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="w-8 h-8 rounded-full flex items-center justify-center text-pink-400 hover:bg-pink-50 transition-colors cursor-pointer border-0 outline-none text-lg"
        >‹</button>
        <span className="font-semibold text-gray-700 text-sm">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 rounded-full flex items-center justify-center text-pink-400 hover:bg-pink-50 transition-colors cursor-pointer border-0 outline-none text-lg"
        >›</button>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {DAYS.map(d => (
          <div key={d} className="text-center text-xs font-semibold text-pink-300 py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const past = isPast(day);
          const sel = isSameDay(selected!, day);
          return (
            <button
              key={day}
              disabled={past}
              onClick={() => !past && onSelect(new Date(viewYear, viewMonth, day))}
              className={`w-8 h-8 mx-auto rounded-full text-sm font-medium transition-all border-0 outline-none flex items-center justify-center
                ${past ? "text-gray-300 cursor-not-allowed" : "cursor-pointer"}
                ${sel
                  ? "text-white"
                  : past
                    ? ""
                    : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                }`}
              style={sel ? { background: "linear-gradient(135deg, #e05c84, #c4365a)" } : {}}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Step2Date({ date, time, onChange, onNext }: Props) {
  const [localDate, setLocalDate] = useState<Date | undefined>(date ?? undefined);
  const [localTime, setLocalTime] = useState(time);

  const handleDate = (d: Date) => {
    setLocalDate(d);
    onChange(d, localTime);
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
        When should our date be?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-pink-400 mb-8 text-base"
      >
        Pick a date and a time ✨
      </motion.p>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex flex-col md:flex-row gap-6 w-full items-start justify-center"
      >
        <MiniCalendar selected={localDate} onSelect={handleDate} />

        <div className="flex flex-col gap-3 w-full md:w-64">
          <p className="text-left text-xs font-semibold text-pink-500 uppercase tracking-widest mb-1">
            What time?
          </p>
          {timeOptions.map((opt, i) => (
            <motion.button
              key={opt.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              onClick={() => handleTime(opt.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all cursor-pointer outline-none ${
                localTime === opt.id
                  ? "border-pink-400 bg-pink-50"
                  : "border-pink-100 bg-white/80 hover:border-pink-200 hover:bg-pink-50/50"
              }`}
              style={
                localTime === opt.id
                  ? { boxShadow: "0 0 0 3px rgba(224,92,132,0.18), 0 2px 12px rgba(224,92,132,0.12)" }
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
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-pink-500 text-sm font-bold"
                >✓</motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: canProceed ? 1 : 0.4, y: 0 }}
        transition={{ delay: 0.55 }}
        whileHover={canProceed ? { scale: 1.05, boxShadow: "0 8px 30px rgba(196,54,90,0.4)" } : {}}
        whileTap={canProceed ? { scale: 0.97 } : {}}
        onClick={canProceed ? onNext : undefined}
        disabled={!canProceed}
        className="mt-8 px-10 py-4 text-lg font-semibold text-white rounded-full border-0 outline-none"
        style={{
          background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)",
          boxShadow: canProceed ? "0 4px 20px rgba(196,54,90,0.35)" : "none",
          cursor: canProceed ? "pointer" : "not-allowed",
        }}
      >
        Next ✨
      </motion.button>
    </div>
  );
}
