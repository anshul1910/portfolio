import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import CountUp from "@/components/shared/CountUp";

const statusClass = {
  live: "live",
  "in-progress": "wip",
  archived: "",
} as const;
const statusText = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
} as const;

export default function HeroProfileSheet() {
  const numbers = profile.stats;
  let row = 0;

  return (
    <div className="sheet-wrap">
      <article className="sheet" aria-label="Developer profile sheet">
        <div className="sh-head">
          <div className="sh-who">
            <img
              src="/profile.png"
              alt={`Portrait of ${profile.name}`}
              width={52}
              height={52}
            />
            <div>
              <b>{profile.name}</b>
              <span>Programmer Analyst</span>
            </div>
          </div>
          <div className="sh-title">
            <h2>Developer profile</h2>
            <p>
              Techrays Labs
              <br />
              Since Feb 2025
            </p>
          </div>
        </div>

        <table className="sh-table">
          <caption>Key facts about {profile.name}&apos;s work</caption>
          <tbody>
            <tr className="grp">
              <th colSpan={2} scope="colgroup">
                By the numbers
              </th>
            </tr>
            {numbers.map((stat) => (
              <tr key={stat.label} style={{ "--i": row++ } as React.CSSProperties}>
                <th scope="row">{stat.label}</th>
                <td className="n">
                  <CountUp value={stat.value} />
                </td>
              </tr>
            ))}
          </tbody>
          <tbody>
            <tr className="grp">
              <th colSpan={2} scope="colgroup">
                Shipped
              </th>
            </tr>
            {projects.map((project) => (
              <tr
                key={project.id}
                style={{ "--i": row++ } as React.CSSProperties}
              >
                <th scope="row">{project.shortTitle ?? project.title}</th>
                <td className={statusClass[project.status]}>
                  {statusText[project.status]}
                </td>
              </tr>
            ))}
          </tbody>
          <tbody>
            <tr className="grp">
              <th colSpan={2} scope="colgroup">
                Right now
              </th>
            </tr>
            <tr style={{ "--i": row++ } as React.CSSProperties}>
              <th scope="row">Focus</th>
              <td>{profile.focus}</td>
            </tr>
            <tr style={{ "--i": row++ } as React.CSSProperties}>
              <th scope="row">Availability</th>
              <td className="open">Open to opportunities</td>
            </tr>
          </tbody>
        </table>
      </article>
    </div>
  );
}
