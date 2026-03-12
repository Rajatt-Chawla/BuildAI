"use client";

import { motion } from "framer-motion";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-32 px-6 lg:px-12 bg-black overflow-hidden flex items-center justify-center min-h-[60vh]">
      {/* Heavy Glowing Gradient Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.15)_0%,rgba(0,0,0,0)_70%)] blur-3xl opacity-80 mix-blend-screen" />
        <div className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.2)_0%,rgba(0,0,0,0)_60%)] blur-2xl opacity-60 mix-blend-screen" />
        <div className="absolute w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0%,rgba(0,0,0,0)_50%)] blur-[100px] opacity-90 mix-blend-screen" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto border border-white/10 rounded-3xl p-12 md:p-20 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden glassmorphism">
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 mix-blend-overlay"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-black font-space-grotesk tracking-tight text-white mb-6 leading-tight">
            Ready to Build the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-purple-highlight">Future of Your Business?</span>
          </h2>
          
          <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop waiting on complex enterprise roadmaps. Let's scope, build, and deploy your first AI prototype in the next 30 days.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <AnimatedButton variant="primary" className="w-full sm:w-auto px-8 py-4 text-lg">
              Start Your Project
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </AnimatedButton>
            <AnimatedButton variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg border-white/20 hover:bg-white/5">
              Book a Strategy Call
            </AnimatedButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
