"use client";

import { useState } from "react";

const services = [
  {
    title: "Secure Global Logistics",
    description:
      "Coordinates secure movement, handling, and shipment of precious metals across global destinations.",
    image: "/images/secure_global_logistics.png",
    imageAlt: "Secure Global Logistics image",
  },
  {
    title: "Physical Precious Metals Trading",
    description:
      "Support for purchasing and selling physical precious metals in bulk form, including gold and silver kilobars.",
    image: "/images/physical_precious_metals_trading.png",
    imageAlt: "Physical Precious Metals Trading image",
  },
  {
    title: "Location Swaps",
    description:
      "Facilitates location swaps by accepting precious metals locally and providing corresponding credit at designated global locations.",
    image: "/images/location_swaps.png",
    imageAlt: "Location Swaps image",
  },
];

const products = [
  {
    title: "Gold Bars",
    description: "LBMA and UAEGD brands of minimum 99.5% purity",
  },
  {
    title: "Silver Bars/Grains",
    description: "LBMA and non-LBMA brands of minimum 99.9% purity",
  },
  {
    title: "Platinum and Palladium Bars",
    description: "LPPM brands of minimum 99.9% purity",
  },
];
const markets = [
  {
    title: "ASIA & MEA",
    description: "UAE, India, Hongkong",
  },
  {
    title: "EUROPE & USA",
    description: "USA, UK, Switzerland",
  },
  {
    title: "South America, Africa",
    description:
      "Ability to trade physical precious metals across various global locations",
  },
];
const reasons = [
  {
    title: "Proven Track Record",
    body: "A decade of consistent performance in global bullion markets.",
  },
  {
    title: "Integrity at the Core",
    body: "Every transaction is built on transparency and trust.",
  },
  {
    title: "Global Market Reach",
    body: "Strong presence across the UAE, Asia, Africa, and Europe.",
  },
  {
    title: "Institutional-Grade Relationships",
    body: "Established relationships with leading banks and bullion partners.",
  },
  {
    title: "Specialized Bullion Expertise",
    body: "Focused proficiency in precious metals trading.",
  },
  {
    title: "Client-Centric Approach",
    body: "Personalized support designed for long‑term partnerships.",
  },
  {
    title: "Disciplined, Professional Operations",
    body: "Disciplined processes backed by strong compliance.",
  },
];

export default function ServicesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main>
      <section className="section section-light">
        <div className="container">
          <p className="eyebrow">What We Offer</p>
          <h1 className="heading" style={{ fontSize: "2.4rem" }}>
            Services
          </h1>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {services.map((service) => (
              <div key={service.title} className="card image-card">
                <div className="image-card__image-wrapper">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="image-card__image"
                  />
                </div>
                <div className="image-card__content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container section-panel">
          <p className="eyebrow">Products</p>
          <h2 className="heading">
            Precious metals offered across premium specifications.
          </h2>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {products.map((product) => (
              <div key={product.title} className="card detail-card">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container section-panel">
          <p className="eyebrow">Markets</p>
          <h2 className="heading">
            Global regions served for physical metals trading.
          </h2>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {markets.map((market) => (
              <div key={market.title} className="card detail-card">
                <h3>{market.title}</h3>
                <p>{market.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" id="why-choose-us">
        <div className="container">
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="heading">
            A professional operating model built for long-term partnerships.
          </h2>
          <div className="accordion" style={{ marginTop: "1rem" }}>
            {reasons.map((item, index) => {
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
      </section>
    </main>
  );
}
