"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { NeuralNetworkBackground } from "@/components/3d/NeuralNetworkBackground";

const ANIMATED_TEXTS = [
  "AI Automation",
  "AI Assistants",
  "AI Predictive Systems",
  "AI Internal Tools",
  "AI Workflows"
];

export function HeroSection() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % ANIMATED_TEXTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <NeuralNetworkBackground />
      
      {/* Background radial gradients for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-purple-highlight/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 glassmorphism mb-8 mt-16 md:mt-0"
        >
          <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
          <span className="text-sm font-medium text-slate-300">BuildAI Lab prototype engine v2.0 is live</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-space-grotesk font-extrabold tracking-tight text-white max-w-5xl leading-tight mb-6"
        >
          Building Intelligent Prototypes for the{" "}
          <br className="hidden md:block" />
          <span className="text-gradient">Future of Business</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed"
        >
          We help companies transform ideas into working AI prototypes within days. Specializing in{" "}
          <span className="inline-block relative min-w-[180px] h-[30px] align-bottom text-left text-neon-blue font-semibold">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={textIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="absolute left-0"
              >
                {ANIMATED_TEXTS[textIndex]}.
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <AnimatedButton variant="primary" className="w-full sm:w-auto text-base">
            Start a Prototype Project
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </AnimatedButton>
          <AnimatedButton variant="outline" className="w-full sm:w-auto text-base bg-white/5 hover:bg-white/10">
            Explore Our Work
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Bottom fade out to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
