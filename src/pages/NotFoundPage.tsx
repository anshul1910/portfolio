import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="wrap lost">
      <p className="num" style={{ color: "var(--blue)" }}>
        404
      </p>
      <h1>This page doesn&apos;t exist</h1>
      <p>The page you&apos;re looking for may have been moved or removed.</p>
      <Link className="btn btn-primary" to="/">
        Back home
      </Link>
    </div>
  );
}
