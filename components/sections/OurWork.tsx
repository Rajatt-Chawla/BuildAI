"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "NeuroGen",
    category: "LLM Agent System",
    image: "/api/placeholder/800/600",
    description: "An autonomous AI agent framework designed for financial data extraction and sentiment analysis.",
    colSpan: "md:col-span-2",
  },
  {
    title: "Visionary",
    category: "Computer Vision",
    image: "/api/placeholder/800/600",
    description: "Real-time defect tracking system for manufacturing defect classification using edge AI.",
    colSpan: "col-span-1",
  },
  {
    title: "Optima",
    category: "Predictive Analytics",
    image: "/api/placeholder/800/600",
    description: "Supply chain optimization tool reducing logistics overhead by 22% using deep learning models.",
    colSpan: "col-span-1",
  },
  {
    title: "Nexus",
    category: "RAG Knowledge Base",
    image: "/api/placeholder/800/600",
    description: "Enterprise knowledge retrieval system indexing 1M+ internal documents with sub-second latency.",
    colSpan: "md:col-span-2",
  },
];

export default function OurWork() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-black" id="work">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          title="Featured Prototypes" 
          subtitle="A glimpse into the intelligent systems we've shipped for our partners."
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className={`group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 ${project.colSpan}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Image Container with Glow Layer */}
              <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-screen" />
              
              <div className="relative h-[400px] w-full overflow-hidden">
                {/* Fallback pattern for placeholder */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-zinc-950 group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-20 flex flex-col justify-between p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-white backdrop-blur-md border border-white/20">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-3xl font-bold text-white font-space-grotesk mb-2">{project.title}</h3>
                  <p className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
