const services = [
  {
    title: "Secure Global Logistics",
    description:
      "Coordinates secure movement, handling, and shipment of precious metals across global destinations.",
  },
  {
    title: "Physical Precious Metals Trading",
    description:
      "Support for purchasing and selling physical precious metals in bulk form, including gold and silver kilobars.",
  },
  {
    title: "Location Swaps",
    description:
      "Facilitates location swaps by accepting precious metals locally and providing corresponding credit at designated global locations.",
  },
];

const products = [
  "Gold Bars",
  "Silver Bars / Grains",
  "Platinum and Palladium Bars",
];
const reasons = [
  "Proven Track Record",
  "Integrity at the Core",
  "Global Market Reach",
  "Institutional-Grade Relationships",
  "Specialized Bullion Expertise",
  "Client-Centric Approach",
];

export default function ServicesPage() {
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
              <div key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="eyebrow">Products</p>
          <h2 className="heading">
            Precious metals offered across premium specifications.
          </h2>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {products.map((product) => (
              <div key={product} className="card">
                <h3>{product}</h3>
                <p>
                  Produced to meet institutional-quality standards with
                  documented purity and sourcing considerations.
                </p>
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
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {reasons.map((reason) => (
              <div key={reason} className="card">
                <h3>{reason}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
