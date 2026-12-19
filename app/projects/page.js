import { siteData } from "../../lib/data";

export const metadata = { title: `Projects | ${siteData.name}` };

// Projects page: calm Coming soon state driven by lib/data.js.
export default function ProjectsPage() {
  const hasProjects = Array.isArray(siteData.projects) && siteData.projects.length > 0;

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-inkPrimary">Projects</h1>
      {!hasProjects ? (
        <div className="rounded-2xl border border-lineSubtle bg-telemetrySurface p-8 shadow-telemetry">
          <p className="font-mono text-xs uppercase tracking-widest text-cyanPulse">Coming soon</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-inkMuted">
            Projects are being prepared and will appear here as soon as they are added to{" "}
            <code className="text-inkPrimary">lib/data.js</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {siteData.projects.map((p) => (
            <article key={p.title} className="rounded-2xl border border-lineSubtle bg-telemetrySurface p-6">
              <h2 className="text-lg font-semibold text-inkPrimary">{p.title}</h2>
              <p className="mt-2 text-sm text-inkMuted">{p.summary}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
