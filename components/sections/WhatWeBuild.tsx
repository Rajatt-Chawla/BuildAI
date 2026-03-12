"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlowingCard } from "@/components/ui/GlowingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code, Cpu, Database, Network, Shield, Zap } from "lucide-react";

const services = [
  {
    title: "AI Strategy & Architecture",
    description: "Designing scalable AI infrastructures tailored to your business goals. We formulate clear roadmaps from concept to deployment.",
    icon: Network,
  },
  {
    title: "Custom LLM Development",
    description: "Fine-tuning and deploying large language models with your proprietary data to create highly contextual and private AI agents.",
    icon: Cpu,
  },
  {
    title: "Intelligent Automation",
    description: "Streamlining complex workflows using AI-driven automation. We replace repetitive tasks with smart, autonomous systems.",
    icon: Zap,
  },
  {
    title: "Computer Vision Systems",
    description: "Building models that understand and process visual data. From defect detection to facial recognition, we unlock visual intelligence.",
    icon: Code, // Placeholder icon
  },
  {
    title: "Data Engineering & Pipeline",
    description: "Structuring and processing unstructured data. We build robust pipelines that feed clean, accurate data into your AI models.",
    icon: Database,
  },
  {
    title: "AI Security & Compliance",
    description: "Ensuring your AI systems are robust against adversarial attacks and compliant with the latest data privacy regulations.",
    icon: Shield,
  },
];

export default function WhatWeBuild() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="relative py-32 px-6 lg:px-12 bg-black overflow-hidden" id="services">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <SectionHeading 
          title="What We Build" 
          subtitle="Enterprise-grade AI solutions engineered for scale, performance, and impact."
          align="center"
        />

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20"
          style={{ y }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlowingCard className="h-full flex flex-col p-8">
                  <div className="p-4 rounded-2xl bg-white/5 w-fit border border-white/10 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold font-space-grotesk text-white mb-4">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed flex-grow">{service.description}</p>
                </GlowingCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
