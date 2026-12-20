import { skillCategories } from "@/data/skills";
import Section from "@/components/shared/Section";

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills" hint="The tools I reach for.">
      <div>
        {skillCategories.map((category) => (
          <div className="stack-row" key={category.id}>
            <h3>{category.title}</h3>
            <ul className="skill-list" aria-label={category.title}>
              {category.skills.map((skill) => (
                <li className="skill" key={skill.name}>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
