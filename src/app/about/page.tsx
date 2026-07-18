"use client";

import { useState } from "react";

const story = [
  "RV International FZCO is a Dubai-based precious metals trading company headquartered in the Dubai Multi Commodities Centre (DMCC).",
  "Established in 2015, the company has steadily built a reputation for integrity, disciplined operations, and consistent performance in the international bullion market.",
  "Our presence extends beyond the UAE, with operational reach across Hong Kong and India, strengthening our connectivity across Asia and enhancing our ability to serve clients in multiple time zones.",
];

const amlItems = [
  {
    title: "AML Policy Statement",
    body: "RV International FZCO is committed to complying with all applicable local and international regulations aimed at preventing money laundering and the financing of terrorism.",
  },
  {
    title: "Enhanced Due Diligence",
    body: "Enhanced Due Diligence is applied whenever a transaction or customer profile presents elevated risk or appears unusual.",
  },
  {
    title: "Responsible Gold Policy Statement",
    body: "We adhere to the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas, including the Gold Supplement.",
  },
  {
    title: "Escalation System",
    body: "An independent escalation mechanism allows employees, partners, and supply-chain participants to report irregularities.",
  },
];

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="section section-light">
      <div className="container">
        <p className="eyebrow">About Us</p>
        <h1
          className="heading"
          style={{ fontSize: "2.4rem", marginBottom: "1rem" }}
        >
          Company story and compliance-led operating principles.
        </h1>
        <div style={{ display: "grid", gap: "1.2rem", marginTop: "1.5rem" }}>
          {story.map((paragraph) => (
            <p key={paragraph} style={{ margin: 0 }}>
              {paragraph}
            </p>
          ))}
        </div>
        <div id="aml-policy" style={{ marginTop: "3rem" }}>
          <h2 className="heading" style={{ fontSize: "1.8rem" }}>
            AML Policy
          </h2>
          <div className="accordion" style={{ marginTop: "1rem" }}>
            {amlItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.title} className="accordion-item">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    {item.title}
                    <span className={`accordion-icon ${isOpen ? "open" : ""}`}>
                      +
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="accordion-content">{item.body}</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
