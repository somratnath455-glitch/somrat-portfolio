import ExpandingCard from "../../components/ExpandingCard";
import { siteData } from "../../lib/data";

export const metadata = { title: `About | ${siteData.name}` };

// About page: bio, age/location context, and expanding curiosity cards.
export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-lineSubtle bg-telemetrySurface/90 p-6 shadow-telemetry">
        <h1 className="text-3xl font-bold text-inkPrimary">About</h1>
        <p className="mt-4 leading-relaxed text-inkPrimary/90">{siteData.bio}</p>
        <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-inkMuted">
          <span>Age: {siteData.age}</span>
          <span>·</span>
          <span>{siteData.location}</span>
          <span>·</span>
          <span>Languages: {siteData.languages.join(", ")}</span>
        </div>
        <p className="mt-3 text-sm text-inkMuted">Hobby: {siteData.hobbyNote}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {siteData.aboutCards.map((card) => (
          <ExpandingCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
