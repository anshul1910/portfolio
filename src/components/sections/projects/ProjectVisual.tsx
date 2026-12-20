import type { ProjectItem } from "@/types";

function InvoiceVisual() {
  const mono = { fontFamily: "var(--font-mono)" };
  const sans = { fontFamily: "var(--font-sans)" };
  const display = { fontFamily: "var(--font-display)" };
  return (
    <svg
      viewBox="0 0 340 290"
      role="img"
      aria-label="Illustration of a GST tax invoice on paper and on a phone, with sample figures"
    >
      {/* Paper invoice */}
      <g transform="rotate(-3 120 150)">
        <rect x="22" y="16" width="200" height="258" rx="10" className="s-fill" stroke="var(--ink)" strokeWidth="2" />
        <text x="38" y="44" className="s-ink" style={{ ...display, fontWeight: 700 }} fontSize="15">Tax invoice</text>
        <text x="38" y="58" className="s-ink-2" style={mono} fontSize="8">Sample data</text>
        <rect x="38" y="68" width="168" height="1.5" className="s-ink" />
        {[
          ["Item A", "₹4,000"],
          ["Item B", "₹2,500"],
          ["Item C", "₹1,200"],
        ].map(([label, amount], i) => (
          <g key={label}>
            <text x="38" y={92 + i * 22} className="s-ink" style={sans} fontSize="10">{label}</text>
            <text x="206" y={92 + i * 22} textAnchor="end" className="s-ink" style={mono} fontSize="10">{amount}</text>
            <rect x="38" y={98 + i * 22} width="168" height="1" className="s-rule" />
          </g>
        ))}
        <text x="38" y="170" className="s-ink-2" style={sans} fontSize="9.5">CGST 9%</text>
        <text x="206" y="170" textAnchor="end" className="s-ink-2" style={mono} fontSize="9.5">₹693</text>
        <text x="38" y="186" className="s-ink-2" style={sans} fontSize="9.5">SGST 9%</text>
        <text x="206" y="186" textAnchor="end" className="s-ink-2" style={mono} fontSize="9.5">₹693</text>
        <rect x="38" y="196" width="168" height="1.5" className="s-ink" />
        <text x="38" y="216" className="s-ink" style={{ ...display, fontWeight: 700 }} fontSize="12">Total</text>
        <text x="206" y="216" textAnchor="end" className="s-ink" style={{ ...mono, fontWeight: 500 }} fontSize="12">₹9,086</text>
        <g transform="rotate(-9 164 246)">
          <rect x="136" y="232" width="56" height="26" rx="6" fill="none" stroke="var(--blue)" strokeWidth="2.5" />
          <text x="164" y="250" textAnchor="middle" className="s-blue" style={{ ...display, fontWeight: 800 }} fontSize="13">Paid</text>
        </g>
      </g>

      {/* Phone */}
      <rect x="214" y="66" width="112" height="212" rx="18" className="s-ink" />
      <rect x="220" y="72" width="100" height="200" rx="13" className="s-fill" />
      <rect x="254" y="77" width="32" height="4" rx="2" className="s-rule" />
      <rect x="230" y="92" width="48" height="6" rx="3" className="s-ink" />
      <rect x="230" y="104" width="34" height="4" rx="2" className="s-rule" />
      <rect x="230" y="118" width="80" height="40" rx="9" className="s-blue" />
      <rect x="238" y="127" width="28" height="4" rx="2" className="s-oblue" opacity=".7" />
      <rect x="238" y="138" width="52" height="10" rx="3" className="s-oblue" />
      {[170, 198, 226].map((y, i) => (
        <g key={y}>
          <rect x="230" y={y} width="80" height="22" rx="6" className="s-paper" />
          <rect x="237" y={y + 7} width={[34, 40, 30][i]} height="4" rx="2" className="s-ink" />
          <rect x="237" y={y + 14} width="22" height="3" rx="1.5" className="s-rule" />
          <rect x="285" y={y + 8} width="18" height="6" rx="3" className="s-blue" />
        </g>
      ))}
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
    return (
      <>
        <img
          className="img-light"
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
        />
        {project.imageDark && (
          <img
            className="img-dark"
            src={project.imageDark}
            alt={`${project.title} screenshot in dark theme`}
            loading="lazy"
          />
        )}
      </>
    );
  }
  const stack = project.techStack.join(" ");
  if (/Flutter/.test(stack)) return <InvoiceVisual />;
  if (/Socket\.IO/.test(stack)) return <ChatVisual />;
  return <BrowserVisual />;
}
