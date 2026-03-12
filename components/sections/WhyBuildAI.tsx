"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [value, isInView]);

  return (
    <div ref={ref} className="text-center p-8 bg-zinc-950/50 rounded-3xl border border-white/5 backdrop-blur-sm relative overflow-hidden group">
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="text-5xl md:text-7xl font-black font-space-grotesk text-white tracking-tighter mb-2">
        {count}
        <span className="text-neon-blue text-4xl align-top">+</span>
      </div>
      <p className="text-zinc-400 font-medium tracking-wide uppercase text-sm">{label}</p>
    </div>
  );
}

export default function WhyBuildAI() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-black relative overflow-hidden">
      {/* Abstract Background Curve */}
      <div className="absolute inset-0 z-0">
        <svg className="absolute w-full h-full opacity-[0.03]" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,400 C320,100 800,700 1440,300 L1440,800 L0,800 Z" fill="#00E5FF"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading 
          title="Why BuildAI Lab" 
          subtitle="We combine academic depth with production rigor to deliver AI that actually works."
          align="center"
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedCounter value={95} label="Prototypes Shipped" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <AnimatedCounter value={14} label="Average Days to MVP" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AnimatedCounter value={3} label="Proprietary Models Built" />
          </motion.div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold font-space-grotesk text-white mb-6">Engineered for the Modern Enterprise</h3>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Most AI initiatives fail because they treat AI as a standalone science project. We build AI as a core engineering component, integrating tightly with your existing authentication, databases, and microservices.
              </p>
              <ul className="space-y-4">
                {['Security-first architecture for sensitive data', 'Scalable deployment on AWS/GCP or specialized GPU clouds', 'Continuous monitoring for model drift and performance'].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-neon-blue mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-zinc-300">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-square md:aspect-auto md:h-96 w-full rounded-3xl overflow-hidden border border-white/10"
            >
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 to-black/80 flex items-center justify-center backdrop-blur-md">
                 <div className="w-32 h-32 rounded-full border border-neon-blue/40 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                    <div className="w-24 h-24 rounded-full border border-purple-highlight/30 flex items-center justify-center animate-[spin_7s_linear_infinite_reverse]">
                        <div className="w-16 h-16 rounded-full bg-neon-blue/20 blur-md shadow-[0_0_30px_#00E5FF]"></div>
                    </div>
                 </div>
               </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
