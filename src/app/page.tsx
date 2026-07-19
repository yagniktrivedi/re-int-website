import Link from "next/link";

const offerItems = [
  {
    title: "Physical Precious Metals",
    description: "LBMA and UAEGD bars (Gold, Silver, Platinum, Palladium)",
    image: "/images/physical_precious%20metals.png",
    imageAlt: "Physical Precious Metals icon",
  },
  {
    title: "Global Logistics",
    description:
      "Secure supply chains across major vaulting hubs (LDN, ZRH, DXB, HKG, SING, NY)",
    image: "/images/global_logistics.png",
    imageAlt: "Global Logistics icon",
  },
];

const doItems = [
  {
    title: "Trading",
    description:
      "Through OTC and all the major commodity trading exchanges globally",
    image: "/images/trading.png",
    imageAlt: "Trading icon",
  },
  {
    title: "Delivery",
    description:
      "Secured and insured delivery options to various international locations",
    image: "/images/delivery.png",
    imageAlt: "Delivery icon",
  },
  {
    title: "Liquidity Network",
    description: "Partnerships with refineries, banks, and brokers",
    image: "/images/liquidity_network.png",
    imageAlt: "Liquidity Network icon",
  },
];

type CardItem = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

function ImageCard({ title, description, image, imageAlt }: CardItem) {
  return (
    <div className="card image-card">
      <div className="image-card__image-wrapper">
        <img src={image} alt={imageAlt} className="image-card__image" />
      </div>
      <div className="image-card__content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              RV International FZCO · DMCC, Dubai
            </p>
            <h1 className="hero-title">
              <span className="hero-title-highlight">
                Sovereign Wealth, Tangible Stability, Timeless Value.
              </span>
            </h1>
            <p className="hero-tagline">
              Global Gold Trading <span className="tag-sep">|</span> Strategic
              Market Presence <span className="tag-sep">|</span> Structured
              Delivery
            </p>
            <p className="hero-intro">
              Global gold trading, strategic market presence, and structured
              delivery built around institutional confidence.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="btn btn-primary hero-cta">
                Explore Services
              </Link>
            </div>
            <p className="quote hero-quote">
              “In a market where trust is the currency of long-term success, RV
              International stands as a partner of choice for serious
              institutional engagements.”
            </p>
          </div>
          <div className="card hero-card">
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
            {offerItems.map((item) => (
              <div key={item.title} className="card image-card">
                <div className="image-card__image-wrapper">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="image-card__image"
                  />
                </div>
                <div className="image-card__content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <p className="eyebrow">What We Do</p>
          <h2 className="heading">
            Operational strengths for market-grade service.
          </h2>
          <div className="card-grid" style={{ marginTop: "1.5rem" }}>
            {doItems.map((item) => (
              <ImageCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                imageAlt={item.imageAlt}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
