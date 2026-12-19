import Link from "next/link";
import ResumeButton from "../components/ResumeButton";
import { siteData } from "../lib/data";

// Home page: name, tagline, circular portrait, GitHub link, and CV placeholder.
export default function HomePage() {
  return (
    <section className="flex flex-col-reverse items-center gap-8 py-6 md:flex-row md:justify-between">
      <div className="max-w-xl">
        <p className="font-mono text-xs uppercase tracking-widest text-cyanPulse">
          {siteData.roleLabel} · {siteData.targetTrack}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-inkPrimary sm:text-5xl">
          {siteData.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-inkMuted">{siteData.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={siteData.github.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-cyanPulse px-4 py-2.5 text-sm font-semibold text-obsidian shadow-telemetryGlow transition hover:brightness-110"
          >
            GitHub: {siteData.github.username}
          </a>
          <ResumeButton />
          <Link
            href="/projects"
            className="rounded-xl border border-lineSubtle px-4 py-2.5 text-sm text-inkPrimary hover:border-cyanPulse/60"
          >
            Projects
          </Link>
        </div>
      </div>

      <div className="relative flex-shrink-0">
        <div className="h-44 w-44 overflow-hidden rounded-full border-2 border-cyanPulse/70 bg-telemetrySurface shadow-telemetryGlow sm:h-52 sm:w-52">
          <img
            src={siteData.photo.src}
            alt={siteData.photo.alt}
            className="h-full w-full rounded-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
