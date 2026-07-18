import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section section-light">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="heading">
          The page you are looking for could not be found.
        </h1>
        <Link
          href="/"
          className="btn btn-primary"
          style={{ marginTop: "1rem" }}
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
