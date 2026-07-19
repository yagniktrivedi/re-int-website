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
    body: "RV International FZCO is committed to complying with all applicable local and international regulations aimed at preventing money laundering and the financing of terrorism. We maintain strict procedural and control measures to support global efforts against illicit financial activity. Our AML framework is reviewed regularly to ensure it remains aligned with evolving regulatory requirements and industry best practices.",
  },
  {
    title: "Enhanced Due Diligence",
    body: "Enhanced Due Diligence (EDD) is applied whenever a transaction or customer profile presents elevated risk or appears unusual. In such cases, additional documentation, clarification, or verification is requested before any transaction proceeds.",
  },
  {
    title: "Responsible Gold Policy Statement",
    body: "RV International FZCO adheres to the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict‑Affected and High‑Risk Areas, including the Gold Supplement. \n We do not engage with, or support, any entity involved in forced labor, child labor, human rights abuses, corruption, or misrepresentation of mineral origin, taxes, or royalties. \n We are committed to maintaining the highest ethical standards across our operations and ensuring that our sourcing practices reflect integrity, transparency, and responsible conduct. Our Responsible Gold Policy operates in alignment with our AML framework and applicable international regulations.",
  },
  {
    title: "Escalation System",
    body: "RV International maintains an independent escalation mechanism that allows employees, partners, and supply‑chain participants to report any irregularities. Concerns may include suspected money laundering, potential terrorist financing, or questionable sourcing practices. Where necessary, such matters are escalated to the appropriate regulatory authorities.",
  },
];

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="section section-light">
      <div className="container">
        <div className="two-col" style={{ alignItems: "start", gap: "2.5rem" }}>
          <div>
            <p className="eyebrow">About Us</p>
            <h1
              className="heading"
              style={{ fontSize: "2.4rem", marginBottom: "1rem" }}
            >
              Company story and compliance-led operating principles.
            </h1>
            <div
              style={{ display: "grid", gap: "1.2rem", marginTop: "1.5rem" }}
            >
              {story.map((paragraph) => (
                <p key={paragraph} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="about-image-wrapper">
            <img
              src="/images/gold-bar-vertical.png"
              alt="Gold bar visual"
              className="about-image"
            />
          </div>
        </div>

        <div id="aml-policy" style={{ marginTop: "3rem" }}>
          <h2 className="heading" style={{ fontSize: "1.8rem" }}>
            AML Policy
          </h2>
          <div className="section-panel" style={{ marginTop: "1.5rem" }}>
            <h3 style={{ margin: "0 0 1rem", fontSize: "1.05rem" }}>
              AML - Overview
            </h3>
            <div style={{ display: "grid", gap: "1rem" }}>
              <p>
                RV International FZCO is firmly committed to full compliance
                with all regulatory requirements related to Anti‑Money
                Laundering (AML) and Combating the Financing of Terrorism (CFT),
                as mandated by the UAE and leading international regulatory
                bodies. We align our practices with global standards established
                by organizations such as the Financial Action Task Force (FATF),
                the United Nations, the European Union, the Organization of
                American States, the Office of Foreign Assets Control (OFAC),
                and relevant UAE regulatory authorities, including the Central
                Bank of the UAE.
              </p>
              <p>
                Within the UAE, AML oversight is led by the Central Bank’s
                Anti‑Money Laundering and Suspicious Cases Unit (AMLSCU), which
                sets the framework for monitoring, reporting, and preventing
                illicit financial activity. The UAE Government has continuously
                strengthened its AML/CFT regime since 2001, enhancing
                transparency, improving financial monitoring, and supporting
                global efforts to combat money laundering and terrorist
                financing.
              </p>
              <p>
                RV International FZCO upholds these standards through strict
                internal controls, rigorous due‑diligence procedures, and a
                zero‑tolerance approach toward any activity that may facilitate
                financial crime. Our policies ensure that all employees,
                partners, and associated persons operate with the highest level
                of integrity and in full alignment with both national and
                international AML/CFT regulations.
              </p>
              <p>
                The UAE has enacted two laws that serve as the foundation for
                the country’s Anti Money Laundering (AML) and counterterrorist
                financing (CTF) efforts: Law No 4/2002, the Anti-Money
                Laundering law, and Law No. 1/2004, the counterterrorism law.
                Although the Anti-Money Laundering law criminalizes money
                laundering, it is administrative Regulation No. 24/2000 that
                provides guidelines for how financial institutions are to
                monitor for money laundering activity.
              </p>
            </div>
          </div>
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
                    <span className="accordion-icon">{isOpen ? "▴" : "▾"}</span>
                  </button>
                  <div
                    className={`accordion-content ${isOpen ? "open" : ""}`}
                    aria-hidden={!isOpen}
                  >
                    {item.body}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
