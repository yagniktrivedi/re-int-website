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
      <head>
        <link rel="icon" href="/images/logo.png" />
      </head>
      <body>
        <header className="site-header">
          <div className="container navbar">
            <Link href="/" className="logo-link">
              <img
                src="/images/logo.png"
                alt="RV International logo"
                className="site-logo"
              />
              <span>RV International</span>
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
              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <svg
                    className="icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
                      stroke="#D4A843"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="9"
                      r="2.2"
                      stroke="#D4A843"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  Unit No: 47-J, Almas Tower, Jumeirah Lakes Towers, Dubai, UAE
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <svg
                    className="icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22 16.92V21C22 21.5304 21.7893 22.0391 21.4142 22.4142C21.0391 22.7893 20.5304 23 20 23C10.6112 23 3 15.3888 3 6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4H9.08C9.29289 4 9.49998 4.07902 9.658 4.21967L11.5 6.03C11.9483 6.455 11.9963 7.1517 11.6329 7.633L9.91 9.9C10.93 11.9 12.1 13.07 14.09 14.09L16.36 12.37C16.84 12.01 17.5369 12.06 17.96 12.5L19.77 14.34C19.91 14.5 19.99 14.71 19.99 14.93V19C19.99 19.55 19.78 20.08 19.39 20.5C19 20.92 18.46 21.11 17.92 21.02C14.51 20.47 12 17.95 11.45 14.54C11.36 13.99 11.55 13.45 11.97 13.06L14 11.07C14.41 10.69 14.86 10.46 15.34 10.39L17.12 10.07C18.2 9.92 19.31 10.22 20.21 10.92C21.11 11.62 21.7 12.68 21.86 13.87C21.93 14.44 22 15.24 22 16.92Z"
                      stroke="#D4A843"
                      strokeWidth="0.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  +971 4 558 6867&nbsp;&nbsp;|&nbsp;&nbsp;+971 4 558 6889
                </span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <svg
                    className="icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 8L12 13L21 8"
                      stroke="#D4A843"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 8V16C21 17.1046 20.1046 18 19 18H5C3.89543 18 3 17.1046 3 16V8"
                      stroke="#D4A843"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <a href="mailto:info@rvinternationaldmcc.com">
                  info@rvinternationaldmcc.com
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
