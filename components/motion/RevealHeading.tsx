"use client";

import { motion } from "motion/react";

interface RevealHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealHeading({ children, className }: RevealHeadingProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.35 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
