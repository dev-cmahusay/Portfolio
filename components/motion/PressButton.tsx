"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const pressTransition = { duration: 0.12, ease: "easeOut" as const };

export function PressButton({
  children,
  className,
  ...props
}: HTMLMotionProps<"button">) {
  return (
    <motion.button
      className={className}
      transition={pressTransition}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function PressLink({
  children,
  className,
  ...props
}: HTMLMotionProps<"a">) {
  return (
    <motion.a
      className={className}
      transition={pressTransition}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.a>
  );
}
