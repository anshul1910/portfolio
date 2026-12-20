import type { ProjectItem } from "@/types";

function PhoneVisual() {
  return (
    <svg viewBox="0 0 260 300" role="img" aria-label="Illustration of a billing app on a phone">
      <rect x="50" y="6" width="160" height="288" rx="26" className="s-ink" />
      <rect x="58" y="14" width="144" height="272" rx="19" className="s-fill" />
      <rect x="106" y="20" width="48" height="6" rx="3" className="s-rule" />
      <rect x="70" y="40" width="70" height="9" rx="4" className="s-ink" />
      <rect x="70" y="56" width="50" height="6" rx="3" className="s-rule" />
      <rect x="70" y="76" width="120" height="48" rx="12" className="s-blue" />
      <rect x="80" y="86" width="40" height="6" rx="3" className="s-oblue" opacity=".7" />
      <rect x="80" y="100" width="76" height="12" rx="4" className="s-oblue" />
      {[138, 174, 210].map((y, i) => (
        <g key={y}>
          <rect x="70" y={y} width="120" height="30" rx="8" className="s-paper" />
          <rect x="78" y={y + 9} width={[46, 54, 40][i]} height="5" rx="2.5" className="s-ink" />
          <rect x="78" y={y + 18} width={[30, 34, 28][i]} height="4" rx="2" className="s-rule" />
          <rect x="156" y={y + 10} width="26" height="8" rx="4" className="s-blue" />
        </g>
      ))}
      <rect x="70" y="252" width="120" height="24" rx="12" className="s-ink" />
      <rect x="106" y="261" width="48" height="6" rx="3" className="s-paper" />
    </svg>
  );
}

function BrowserVisual() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a website in a browser window">
      <rect x="8" y="8" width="304" height="184" rx="12" className="s-fill" stroke="var(--ink)" strokeWidth="2" />
      <path d="M8 36h304" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="24" cy="22" r="4" className="s-ink" />
      <circle cx="38" cy="22" r="4" className="s-rule" />
      <circle cx="52" cy="22" r="4" className="s-rule" />
      <rect x="26" y="58" width="130" height="22" rx="4" className="s-ink" />
      <rect x="26" y="86" width="90" height="22" rx="4" className="s-rule" />
      <rect x="26" y="122" width="100" height="9" rx="4" className="s-rule" />
      <rect x="26" y="148" width="62" height="20" rx="10" className="s-blue" />
      <rect x="196" y="58" width="96" height="110" rx="8" className="s-paper" stroke="var(--rule)" strokeWidth="1.5" />
      <rect x="206" y="70" width="40" height="5" rx="2.5" className="s-ink" />
      <rect x="206" y="86" width="76" height="4" rx="2" className="s-rule" />
      <rect x="206" y="97" width="66" height="4" rx="2" className="s-rule" />
      <rect x="206" y="108" width="72" height="4" rx="2" className="s-rule" />
      <rect x="206" y="130" width="76" height="26" rx="6" className="s-blue" opacity=".85" />
    </svg>
  );
}

function ChatVisual() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a chat conversation with a typing indicator">
      <rect x="8" y="8" width="304" height="184" rx="14" className="s-fill" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="30" cy="30" r="9" className="s-blue" />
      <rect x="46" y="23" width="70" height="7" rx="3.5" className="s-ink" />
      <rect x="46" y="34" width="40" height="4" rx="2" className="s-rule" />
      <path d="M8 52h304" stroke="var(--rule)" strokeWidth="1.5" />
      <rect x="24" y="64" width="120" height="26" rx="13" className="s-paper" />
      <rect x="36" y="74" width="80" height="6" rx="3" className="s-rule" />
      <rect x="140" y="98" width="156" height="26" rx="13" className="s-blue" />
      <rect x="154" y="108" width="100" height="6" rx="3" className="s-oblue" opacity=".85" />
      <rect x="24" y="132" width="60" height="24" rx="12" className="s-paper" />
      <circle cx="42" cy="144" r="3" className="s-ink" />
      <circle cx="54" cy="144" r="3" className="s-ink" opacity=".6" />
      <circle cx="66" cy="144" r="3" className="s-ink" opacity=".3" />
      <rect x="24" y="164" width="224" height="18" rx="9" className="s-paper" />
      <circle cx="283" cy="173" r="10" className="s-ink" />
    </svg>
  );
}

export default function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />;
  }
  const stack = project.techStack.join(" ");
  if (/Flutter/.test(stack)) return <PhoneVisual />;
  if (/Socket\.IO/.test(stack)) return <ChatVisual />;
  return <BrowserVisual />;
}
