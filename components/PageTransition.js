"use client";

import { motion, useReducedMotion } from "framer-motion";

// Subtle route entrance transition using only transform and opacity.
export default function PageTransition({ children }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative z-20"
    >
      {children}
    </motion.div>
  );
}
