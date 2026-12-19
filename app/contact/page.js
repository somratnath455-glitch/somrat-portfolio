import { siteData } from "../../lib/data";

export const metadata = { title: `Contact | ${siteData.name}` };

// Contact page: email, GitHub, and LinkedIn cards only (no form, phone, or address).
export default function ContactPage() {
  const cards = [
    { label: "Email", value: siteData.email, href: `mailto:${siteData.email}` },
    { label: "GitHub", value: siteData.github.username, href: siteData.github.url },
    { label: "LinkedIn", value: "Somrat Nath", href: siteData.linkedin }
  ];

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-inkPrimary">Contact</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <a
            key={card.label}
            href={card.href}
            target={card.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={card.href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="rounded-2xl border border-lineSubtle bg-telemetrySurface p-6 shadow-telemetry transition hover:-translate-y-1 hover:border-cyanPulse/60 hover:shadow-telemetryGlow"
          >
            <p className="font-mono text-xs text-cyanPulse">{card.label}</p>
            <p className="mt-2 break-all text-sm font-medium text-inkPrimary">{card.value}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
