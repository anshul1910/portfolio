import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useRotatingText } from "@/hooks/useRotatingText";
import HeroProfileSheet from "./HeroProfileSheet";

export default function HeroSection() {
  const typed = useRotatingText(profile.rotatingPhrases);
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div>
          <p className="status">
            <i aria-hidden="true" />
            {profile.availability}
          </p>
          <h1>
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </h1>
          <p className="now">
            <small>{profile.roles.join(" and ")}.</small>
            <strong className="caret" aria-hidden="true">
              {typed}
            </strong>
          </p>
          <p className="lede">{profile.shortTagline}</p>
          <div className="cta">
            <a className="btn btn-primary" href="#projects">
              View projects <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
            <a className="btn" href={profile.resumeUrl} download>
              Download resume
            </a>
          </div>
        </div>

        <HeroProfileSheet />
      </div>
    </section>
  );
}
