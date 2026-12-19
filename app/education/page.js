import ExpandingCard from "../../components/ExpandingCard";
import { siteData } from "../../lib/data";

export const metadata = { title: `Education & Experience | ${siteData.name}` };

// Education & Experience page: schooling, BCA affiliation, and KRC Dev Group.
export default function EducationPage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-inkPrimary">Education</h1>
        <div className="grid gap-4 md:grid-cols-3">
          {siteData.education.map((item) => (
            <ExpandingCard key={item.title} {...item} />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-inkPrimary">Experience</h2>
        <div className="grid gap-4">
          {siteData.experience.map((item) => (
            <ExpandingCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
