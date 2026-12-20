import { ChevronDown } from "lucide-react";
import type { ExperienceItem } from "@/types";

export default function ExperienceCard({
  item,
  defaultOpen = false,
}: {
  item: ExperienceItem;
  defaultOpen?: boolean;
}) {
  return (
    <details className="role" open={defaultOpen}>
      <summary>
        <h3>
          {item.role}
          <span>
            {item.company}, {item.location.split(",")[0]}
          </span>
        </h3>
        <span className="when">{item.duration}</span>
        <span className="chev" aria-hidden="true">
          <ChevronDown />
        </span>
      </summary>
      <div className="role-body">
        <ul className="points">
          {item.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Technologies">
          {item.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}
