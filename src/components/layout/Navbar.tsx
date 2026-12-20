import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/BrandIcons";
import { NAV_LINKS } from "@/constants/navigation";
import { profile } from "@/data/profile";
import { useTheme } from "@/hooks/useTheme";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="mark" href="#home" aria-label={`${profile.name}, back to top`}>
          <b>AD</b>
          <span>{profile.name}</span>
        </a>

        <nav aria-label="Primary">
          <ul className={menuOpen ? "links open" : "links"} id="primary-links">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={activeId === id ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="menu-extra">
              <a href={profile.resumeUrl} download>
                <FileDown aria-hidden="true" /> Resume
              </a>
            </li>
            <li className="menu-extra">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon width={16} height={16} /> GitHub
              </a>
            </li>
            <li className="menu-extra">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon width={16} height={16} /> LinkedIn
              </a>
            </li>
          </ul>
        </nav>

        <div className="tools">
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
          <a className="btn btn-primary" href="#contact">
            Hire me
          </a>
          <button
            className="icon-btn menu-btn"
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-links"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
