import { useState } from "react";
import { profile } from "@/data/profile";
import Section from "@/components/shared/Section";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the address is visible and selectable.
    }
  };

  return (
    <Section
      id="contact"
      title="Contact"
      hint="Replies usually within a couple of days."
    >
      <p className="contact-lead">
        Building a mobile app or a web product? Tell me what you need and
        I&apos;ll tell you how I&apos;d approach it.
      </p>
      <div className="contact-grid">
        <ul className="reach">
          <li>
            <span>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="copy" type="button" onClick={copyEmail}>
              {copied ? "Copied" : "Copy email"}
            </button>
          </li>
          <li>
            <span>Phone</span>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="num">
              {profile.phone}
            </a>
          </li>
          <li>
            <span>Location</span>
            <b>{profile.location}</b>
          </li>
          <li>
            <span>GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.github.replace("https://", "")}
            </a>
          </li>
          <li>
            <span>LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedin.replace("https://", "")}
            </a>
          </li>
        </ul>
        <ContactForm />
      </div>
    </Section>
  );
}
