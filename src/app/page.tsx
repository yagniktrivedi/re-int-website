import Link from "next/link";

const offerings = [
  {
    title: "Physical Precious Metals",
    description:
      "LBMA and UAEGD bars across gold, silver, platinum, and palladium.",
  },
  {
    title: "Global Logistics",
    description:
      "Secure movement across major vaulting hubs including LDN, ZRH, DXB, HKG, and NY.",
  },
  {
    title: "Trading",
    description:
      "OTC and exchange-based execution with disciplined market access.",
  },
  {
    title: "Delivery",
    description:
      "Insured delivery and settlement support for international locations.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">RV International FZCO · DMCC, Dubai</p>
            <h1>Sovereign Wealth, Tangible Stability, Timeless Value.</h1>
            <p>
              Global gold trading, strategic market presence, and structured
              delivery built around institutional confidence.
            </p>
            <Link href="/services" className="btn btn-primary">
              Explore Services
            </Link>
            <p className="quote">
              “In a market where trust is the currency of long-term success, RV
              International stands as a partner of choice for serious
              institutional engagements.”
            </p>
          </div>
          <div className="card">
            <h3>Institutional Grade</h3>
            <p>
              Founded in 2015, RV International delivers disciplined execution,
              reliable access, and a compliance-led operating model.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container two-col">
          <div>
            <p className="eyebrow">RV International FZCO</p>
            <h2 className="heading">
              A disciplined partner in the global bullion ecosystem.
            </h2>
            <p>
              Since 2015, we have earned the trust of industry professionals by
              delivering consistent execution, reliable market access, and a
              standard of professionalism that speaks for itself.
            </p>
            <p>
              Our presence spans the Middle East, Asia, Europe, and Africa,
              backed by strong relationships with traders, jewelers, refineries,
              and institutional banks.
            </p>
          </div>
          <div className="stats">
            <div className="stat">
              <strong>2015</strong>
              <span>Established in Dubai</span>
            </div>
            <div className="stat">
              <strong>4</strong>
              <span>Continents served</span>
            </div>
            <div className="stat">
              <strong>Global</strong>
              <span>Cross-border logistics</span>
            </div>
            <div className="stat">
              <strong>AML</strong>
              <span>Compliance-led operations</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="eyebrow">What We Offer</p>
          <h2 className="heading">
            Capabilities shaped for institutional precision.
          </h2>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {offerings.map((item) => (
              <div key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
