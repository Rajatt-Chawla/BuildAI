"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description: "We audit your existing systems, map data flows, and identify high-impact AI opportunities. Expect a detailed architecture plan within days.",
  },
  {
    num: "02",
    title: "Rapid Prototyping",
    description: "Using cutting-edge frameworks, we build a functioning AI prototype in 2-4 weeks, allowing you to test assumptions before heavy investment.",
  },
  {
    num: "03",
    title: "Iteration & Fine-tuning",
    description: "We gather feedback, fine-tune models on your proprietary data, and refine the user experience to perfection.",
  },
  {
    num: "04",
    title: "Deployment & Scaling",
    description: "Secure, performant deployment to production. We ensure the AI system integrates seamlessly with your existing tech stack.",
  },
];

export default function HowWeWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-32 px-6 lg:px-12 bg-zinc-950 relative" ref={containerRef} id="process">
      <div className="max-w-4xl mx-auto">
        <SectionHeading 
          title="How We Work" 
          subtitle="A highly optimized process for taking AI concepts into production fast."
        />

        <div className="mt-24 relative pl-8 md:pl-0">
          {/* Animated vertical line (desktop center, mobile left) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2" />
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-[2px] bg-neon-blue -translate-x-1/2 shadow-[0_0_10px_#00E5FF,0_0_20px_#00E5FF] hidden md:block" 
            style={{ height: lineHeight }} 
          />

          <div className="space-y-16 md:space-y-32">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className="relative flex flex-col md:flex-row items-center w-full">
                  
                  {/* Glowing Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="absolute left-[-32px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_15px_#00E5FF] z-10"
                  />

                  {/* Content Container */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end md:pr-16 text-left md:text-right' : 'md:justify-start md:pl-16 text-left mt-8 md:mt-0 md:ml-auto'}`}
                  >
                    <div className="bg-black/40 border border-white/10 backdrop-blur-md p-8 rounded-2xl relative group hover:border-neon-blue/40 transition-colors w-full">
                      <div className="text-5xl font-black text-white/5 absolute -top-6 -right-2 md:right-auto font-space-grotesk pointer-events-none group-hover:text-neon-blue/10 transition-colors">
                        {step.num}
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-3 font-space-grotesk">{step.title}</h4>
                      <p className="text-zinc-400 leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
