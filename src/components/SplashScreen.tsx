"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Ripple } from "./ui/Ripple"; // adjust path if needed

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const fullText = "WELCOME TO MY";
  const nameText = "PORTFOLIO";

  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (step === 0) {
      if (text.length < fullText.length) {
        timeout = setTimeout(() => {
          setText(fullText.slice(0, text.length + 1));
        }, 35);
      } else {
        setTimeout(() => setStep(1), 400);
      }
    }

    if (step === 1) {
      if (name.length < nameText.length) {
        timeout = setTimeout(() => {
          setName(nameText.slice(0, name.length + 1));
        }, 70);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 900);
        }, 1200);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, name, step, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
        >
          {/* 🔥 RIPPLE EFFECT */}
          {/* 🔥 BACKGROUND GLOW */}
<motion.div
  animate={{ scale: [1, 1.2, 1] }}
  transition={{ duration: 4, repeat: Infinity }}
  className="absolute w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full z-0"
/>

{/* 🔥 RIPPLE */}
<Ripple
  mainCircleSize={220}
  mainCircleOpacity={0.3}
  numCircles={8}
  className="absolute inset-0 z-10"
/>

          {/* 🔥 CONTENT */}
          <div className="relative flex flex-col items-center space-y-6 text-center">

            {/* TYPING TEXT */}
            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className="text-xl md:text-2xl tracking-[0.35em] text-white/70 font-mono uppercase"
            >
              {text}
              <span className="animate-pulse">|</span>
            </motion.h1>

            {/* MAIN TITLE */}
            {step >= 1 && (
              <motion.h2
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1 }}
                className="relative text-6xl md:text-8xl font-bold tracking-tight overflow-hidden"
              >
                <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-700 bg-clip-text text-transparent">
                  {name}
                </span>

                {/* LIGHT SWEEP */}
                {name.length === nameText.length && (
                  <motion.span
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ duration: 1.2 }}
                    className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                )}

                <span className="text-red-500 animate-pulse">|</span>
              </motion.h2>
            )}
          </div>

          {/* 🔥 NOISE TEXTURE */}
          <div className="absolute inset-0 opacity-[0.03] bg-noise mix-blend-overlay" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}