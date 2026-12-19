import Link from "next/link";
import { siteData } from "../lib/data";

// Compact footer with KRC Dev Group attribution and zero private data.
export default function Footer() {
  return (
    <footer className="relative z-20 mt-16 border-t border-lineSubtle bg-obsidian/90">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-4 py-6 text-xs text-inkMuted sm:flex-row sm:items-center">
        <p>
          {siteData.name} · Age {siteData.age} · {siteData.roleLabel}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={siteData.krcGroup.url} target="_blank" rel="noreferrer" className="hover:text-cyanPulse">
            {siteData.krcGroup.role}
          </a>
          <Link href="/contact" className="hover:text-cyanPulse">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
