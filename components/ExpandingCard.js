"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Expanding card supporting hover, keyboard focus, and mobile tap-to-toggle
// without overlapping neighbouring items in CSS grid/flex flow.
export default function ExpandingCard({ title, summary, details }) {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setExpanded((prev) => !prev);
    }
  }

  return (
    <motion.article
      tabIndex={0}
      role="button"
      aria-expanded={expanded}
      onClick={() => setExpanded((prev) => !prev)}
      onKeyDown={handleKeyDown}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer rounded-2xl border border-lineSubtle bg-telemetrySurface/90 p-5 shadow-telemetry outline-none transition-[border-color,box-shadow,background-color] duration-300 hover:border-cyanPulse/60 hover:bg-telemetryElevated hover:shadow-telemetryGlow focus-visible:ring-2 focus-visible:ring-cyanPulse"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-inkPrimary">{title}</h3>
          <p className="mt-1 text-sm text-inkMuted">{summary}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-0.5 font-mono text-xs text-cyanPulse transition-transform duration-300 group-hover:translate-y-0.5"
        >
          {expanded ? "−" : "+"}
        </span>
      </div>

      {/* CSS grid-rows transition avoids layout jumps and stays GPU-friendly */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          expanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 border-t border-lineSubtle pt-3 text-sm leading-relaxed text-inkPrimary/90">
            {details}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
