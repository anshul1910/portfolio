import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  hint?: string;
  children: ReactNode;
}

export default function Section({ id, title, hint, children }: SectionProps) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="wrap rail">
        <div className="rail-title">
          <h2 id={`${id}-heading`}>{title}</h2>
          {hint && <p>{hint}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
