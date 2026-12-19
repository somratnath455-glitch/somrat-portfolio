"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "../lib/data";

// Responsive navigation bar with mobile drawer toggle and accessible focus rings.
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-lineSubtle/80 bg-obsidian/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-mono text-sm font-semibold tracking-wide text-cyanPulse focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanPulse"
        >
          {siteData.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {siteData.navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  active ? "text-cyanPulse" : "text-inkMuted hover:text-inkPrimary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg border border-lineSubtle px-3 py-1.5 font-mono text-xs text-inkPrimary md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-lineSubtle bg-telemetrySurface px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-2">
            {siteData.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-1.5 text-sm ${
                    pathname === item.href ? "bg-telemetryElevated text-cyanPulse" : "text-inkPrimary"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
