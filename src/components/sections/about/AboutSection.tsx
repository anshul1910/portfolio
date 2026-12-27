import { profile } from "@/data/profile";
import { aboutTimeline, aboutFacts, careerGoals } from "@/data/about";
import Section from "@/components/shared/Section";

export default function AboutSection() {
  const facts = [
    { label: "Based in", value: profile.location },
    ...aboutFacts,
    { label: "Availability", value: "Open to opportunities" },
  ];

  return (
    <Section id="about" title="About" hint="Who is behind the code.">
      <p className="about-lead">{profile.summary}</p>

      <div className="about-split">
        <figure className="id-card">
          <img
            src="/profile.png"
            alt={profile.name}
            width={200}
            height={250}
            loading="lazy"
          />
        </figure>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="timeline" aria-label="Education and career timeline">
        {aboutTimeline.map((item) => (
          <li key={item.title}>
            <time>{item.year}</time>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="goal">
        <h3>What&apos;s next</h3>
        <p>{careerGoals}</p>
      </div>
    </Section>
  );
}
