"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function GlowingCard({ children, className, delay = 0 }: GlowingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={cn(
        "group relative rounded-2xl p-px overflow-hidden",
        className
      )}
    >
      {/* Animated Edge Glow */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-neon-blue/30 via-transparent to-purple-highlight/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      
      {/* Glow Follow Effect could go here in future */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative h-full glassmorphism-card rounded-[15px] p-8 z-10">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-blue/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-highlight/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        {children}
      </div>
    </motion.div>
  );
}
