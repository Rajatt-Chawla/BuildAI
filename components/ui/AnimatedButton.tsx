"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
  className?: string;
}

export function AnimatedButton({ variant = "primary", children, className, ...props }: AnimatedButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium transition-colors overflow-hidden rounded-full group";
  
  const variants = {
    primary: "bg-foreground text-background hover:bg-white",
    secondary: "glassmorphism text-foreground border-white/10 hover:border-white/20",
    outline: "text-foreground border border-white/20 hover:border-white/40",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-purple-highlight opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {variant === "primary" && (
        <span className="absolute inset-0 rounded-full border border-white/10 group-hover:border-white/30 transition-colors" />
      )}
    </motion.button>
  );
}
