import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSearch } from "wouter";
import confetti from "canvas-confetti";
import FloatingHearts from "@/components/FloatingHearts";
import { useToast } from "@/hooks/use-toast";

function formatDate(dateStr: string): string {
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function getActivityEmoji(activity: string): string {
  const map: Record<string, string> = {
    "Pizza Night": "🍕",
    "Fancy Sushi": "🍣",
    "Burgers & Shakes": "🍔",
    "Taco Tuesday": "🌮",
    "Cozy Italian": "🍝",
    "Something Light": "🥗",
    "Coffee & Dessert": "☕",
    "Ramen Vibes": "🍜",
  };
  return map[activity] ?? "🍽️";
}

function getTimeEmoji(time: string): string {
  const map: Record<string, string> = {
    Morning: "☀️",
    Afternoon: "🌤️",
    Evening: "🌙",
    "Late Night": "✨",
  };
  return map[time] ?? "⏰";
}

export default function Result() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  const dateStr = params.get("date") ?? "";
  const time = params.get("time") ?? "";
  const activity = params.get("activity") ?? "";
  const { toast } = useToast();

  const [confettiFired, setConfettiFired] = useState(false);

  const isValid = !!dateStr && !!time && !!activity;

  useEffect(() => {
    if (!isValid || confettiFired) return;
    setConfettiFired(true);

    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        origin: { y: 0.6 },
        ...opts,
        particleCount: Math.floor(200 * particleRatio),
      });
    };

    setTimeout(() => {
      fire(0.25, { spread: 26, startVelocity: 55, colors: ["#e05c84", "#f08ca8", "#ffd6e7"] });
      fire(0.2, { spread: 60, colors: ["#c4365a", "#ff9eb5", "#fff0f5"] });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ["#e05c84", "#f08ca8"] });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, colors: ["#c4365a"] });
      fire(0.1, { spread: 120, startVelocity: 45, colors: ["#ffd6e7", "#e05c84"] });
    }, 400);
  }, [isValid, confettiFired]);

  const copyDetails = () => {
    const formattedDate = formatDate(dateStr);
    const text = `💌 Our Date Plan:\n📅 ${formattedDate}\n${getTimeEmoji(time)} ${time}\n${getActivityEmoji(activity)} ${activity}`;
    navigator.clipboard.writeText(text).then(() => {
      toast({ title: "Copied! 💕", description: "Date details copied to clipboard." });
    });
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast({ title: "Link copied! 🔗", description: "Share this link with your date." });
    });
  };

  if (!isValid) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #fff0f5 0%, #ffe4ef 40%, #ffd6e7 100%)" }}>
        <div className="text-center">
          <div className="text-6xl mb-4">💔</div>
          <h2
            className="text-3xl font-bold mb-4"
            style={{
              fontFamily: "Georgia, serif",
              background: "linear-gradient(135deg, #c4365a 0%, #e05c84 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Oops! No date planned yet.
          </h2>
          <a
            href="/"
            className="inline-block mt-4 px-8 py-3 text-white rounded-full font-semibold"
            style={{ background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)" }}
          >
            Plan a date 💕
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #fff0f5 0%, #ffe4ef 40%, #ffd6e7 100%)" }}
    >
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-md">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="text-7xl mb-6"
        >
          ❤️
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl sm:text-6xl font-bold mb-3 leading-tight"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            background: "linear-gradient(135deg, #c4365a 0%, #e05c84 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          It's a date! 💌
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-pink-400 mb-8 text-base"
        >
          I'm so excited! Here's the plan:
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.45, type: "spring", stiffness: 200, damping: 22 }}
          className="w-full bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-8"
          style={{ boxShadow: "0 8px 40px rgba(196, 54, 90, 0.15)" }}
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: "#fde4ee" }}>
                📅
              </div>
              <div className="text-left">
                <div className="text-xs uppercase tracking-wider text-pink-400 font-semibold mb-0.5">Date</div>
                <div className="text-gray-800 font-semibold text-lg">{formatDate(dateStr)}</div>
              </div>
            </div>

            <div className="w-full h-px bg-pink-100" />

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: "#fde4ee" }}>
                {getTimeEmoji(time)}
              </div>
              <div className="text-left">
                <div className="text-xs uppercase tracking-wider text-pink-400 font-semibold mb-0.5">Time</div>
                <div className="text-gray-800 font-semibold text-lg">{time}</div>
              </div>
            </div>

            <div className="w-full h-px bg-pink-100" />

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: "#fde4ee" }}>
                {getActivityEmoji(activity)}
              </div>
              <div className="text-left">
                <div className="text-xs uppercase tracking-wider text-pink-400 font-semibold mb-0.5">Vibe</div>
                <div className="text-gray-800 font-semibold text-lg">{activity}</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-3 w-full"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(196, 54, 90, 0.4)" }}
            whileTap={{ scale: 0.97 }}
            onClick={copyDetails}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 text-white font-semibold rounded-2xl border-0 outline-none cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #e05c84 0%, #c4365a 100%)",
              boxShadow: "0 4px 20px rgba(196, 54, 90, 0.35)",
            }}
          >
            <span>📋</span> Copy Details
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 4px 16px rgba(196, 54, 90, 0.15)" }}
            whileTap={{ scale: 0.97 }}
            onClick={copyLink}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold rounded-2xl border-2 border-pink-200 bg-white/80 outline-none cursor-pointer"
            style={{ color: "#c4365a" }}
          >
            <span>🔗</span> Copy Link
          </motion.button>
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          href="/"
          className="mt-6 text-sm text-pink-400 hover:text-pink-600 underline underline-offset-2 transition-colors"
        >
          Plan another date 💕
        </motion.a>
      </div>
    </div>
  );
}
