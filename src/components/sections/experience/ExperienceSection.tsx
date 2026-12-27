import { experienceItems } from "@/data/experience";
import Section from "@/components/shared/Section";
import ExperienceCard from "./ExperienceCard";

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      title="Experience"
      hint="Where I've shipped. Open a role for the detail."
    >
      <div className="roles">
        {experienceItems.map((item, i) => (
          <ExperienceCard key={item.id} item={item} defaultOpen={i === 0} />
        ))}
      </div>
    </Section>
  );
}
