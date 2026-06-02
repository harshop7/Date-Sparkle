import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";
import Step1Invite from "@/components/steps/Step1Invite";
import Step2Date from "@/components/steps/Step2Date";
import Step3Food from "@/components/steps/Step3Food";
import FloatingHearts from "@/components/FloatingHearts";

export type DateState = {
  date: Date | null;
  time: string;
  activity: string;
};

const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 60 : -60,
    opacity: 0,
    scale: 0.97,
  }),
};

export default function DatePlanner() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dateState, setDateState] = useState<DateState>({
    date: null,
    time: "",
    activity: "",
  });
  const [, navigate] = useLocation();

  const goNext = () => {
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goFinish = () => {
    if (!dateState.date || !dateState.time || !dateState.activity) return;
    const dateStr = dateState.date.toISOString().split("T")[0];
    const params = new URLSearchParams({
      date: dateStr,
      time: dateState.time,
      activity: dateState.activity,
    });
    navigate(`/result?${params.toString()}`);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: "linear-gradient(135deg, #fff0f5 0%, #ffe4ef 40%, #ffd6e7 100%)" }}>
      <FloatingHearts />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 0 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-lg"
            >
              <Step1Invite onYes={goNext} />
            </motion.div>
          )}
          {step === 1 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-2xl"
            >
              <Step2Date
                date={dateState.date}
                time={dateState.time}
                onChange={(d, t) => setDateState((s) => ({ ...s, date: d, time: t }))}
                onNext={goNext}
              />
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-2xl"
            >
              <Step3Food
                activity={dateState.activity}
                onChange={(a) => setDateState((s) => ({ ...s, activity: a }))}
                onFinish={goFinish}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
