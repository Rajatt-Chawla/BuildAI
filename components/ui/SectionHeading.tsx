"use client";

import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({ title, subtitle, className, align = "center" }: SectionHeadingProps) {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto"
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className={cn("flex flex-col gap-4 mb-16 max-w-3xl", alignmentClasses[align], className)}
    >
      <motion.p variants={item} className="text-neon-blue font-semibold tracking-wider text-sm uppercase">
        {subtitle}
      </motion.p>
      <motion.h2 
        variants={item}
        className="text-3xl md:text-5xl font-space-grotesk font-bold tracking-tight text-white mb-4"
      >
        <span className="text-gradient inline-block pb-2">{title}</span>
      </motion.h2>
      <motion.div 
        variants={item}
        className="h-px w-24 bg-gradient-to-r from-neon-blue/50 via-purple-highlight/50 to-transparent"
      />
    </motion.div>
  );
}
