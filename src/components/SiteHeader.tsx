"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import TradingViewTicker from "./TradingViewTicker";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const activeClass = (path: string) =>
    pathname === path ? "nav-link active" : "nav-link";

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link href="/" className="logo-link" onClick={() => setIsOpen(false)}>
          <img
            src="/images/logo.png"
            alt="RV International logo"
            className="site-logo"
          />
          <span>RV International</span>
        </Link>
        <TradingViewTicker />
        <button
          type="button"
          className={`mobile-menu-button ${isOpen ? "open" : ""}`}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className={`nav-links ${isOpen ? "open" : ""}`}
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className={activeClass("/")}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={activeClass("/about")}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className={activeClass("/services")}
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/contact"
            className={activeClass("/contact")}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
