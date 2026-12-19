import ExpandingCard from "../../components/ExpandingCard";
import { siteData } from "../../lib/data";

export const metadata = { title: `Skills | ${siteData.name}` };

// Skills page: core languages, current learning, and future cybersecurity path.
export default function SkillsPage() {
  const groups = [
    { heading: "Core Skills", items: siteData.skills.core },
    { heading: "Learning Now", items: siteData.skills.learning },
    { heading: "Future Direction", items: siteData.skills.future }
  ];

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold text-inkPrimary">Skills</h1>
      {groups.map((group) => (
        <div key={group.heading} className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyanPulse">{group.heading}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {group.items.map((item) => (
              <ExpandingCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
