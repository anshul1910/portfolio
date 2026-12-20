import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <p>
          &copy; {year} {profile.name}. {profile.roles[0]}.
        </p>
        <nav aria-label="Footer">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#home">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
