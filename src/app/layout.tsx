import Link from "next/link";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RV International FZCO",
  description:
    "Institutional-grade precious metals trading with a global footprint.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container navbar">
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.25rem",
                color: "#f8f4ec",
              }}
            >
              RV International
            </Link>
            <nav className="nav-links" aria-label="Primary navigation">
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact Us</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container footer-grid">
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  marginBottom: "0.5rem",
                }}
              >
                RV International
              </h3>
              <p>
                RV International FZCO established in 2015 in Dubai – UAE,
                providing clients with a full-service precious metal trading
                capability.
              </p>
            </div>
            <div>
              <h3 style={{ marginBottom: "0.65rem" }}>Quick Links</h3>
              <div style={{ display: "grid", gap: "0.4rem" }}>
                <Link href="/about">About RV International</Link>
                <Link href="/services">Services</Link>
                <Link href="/about#aml-policy">Compliance & AML Policy</Link>
                <Link href="/contact">Contact Us</Link>
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: "0.65rem" }}>Contact</h3>
              <p>
                Unit No: 47-J, Almas Tower, Jumeirah Lakes Towers, Dubai, UAE
              </p>
              <p>+971 4 558 6867</p>
              <p>+971 4 558 6889</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
