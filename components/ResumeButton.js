"use client";

import { useState } from "react";
import { siteData } from "../lib/data";

// Safe placeholder CV button until /public/resume.pdf is uploaded.
export default function ResumeButton() {
  const [notice, setNotice] = useState("");

  async function handleCheck(event) {
    event.preventDefault();
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 1500);
      const res = await fetch(siteData.resume.href, { method: "HEAD", signal: controller.signal });
      window.clearTimeout(timeout);
      if (res.ok) {
        window.open(siteData.resume.href, "_blank", "noopener,noreferrer");
        return;
      }
    } catch {
      // Fall through to calm placeholder notice.
    }
    setNotice("Resume PDF not uploaded yet.");
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleCheck}
        className="rounded-xl border border-lineSubtle bg-telemetrySurface px-4 py-2.5 text-sm font-medium text-inkPrimary shadow-telemetry transition hover:border-cyanPulse/60"
      >
        {siteData.resume.label}
      </button>
      {notice && <span className="font-mono text-xs text-inkMuted">{notice}</span>}
    </div>
  );
}
