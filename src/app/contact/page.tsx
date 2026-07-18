export default function ContactPage() {
  return (
    <main className="section section-light">
      <div className="container">
        <p className="eyebrow">Contact Us</p>
        <h1 className="heading" style={{ fontSize: "2.4rem" }}>
          Get in touch with the RV International team.
        </h1>
        <div className="contact-grid" style={{ marginTop: "1.8rem" }}>
          <div>
            <p>
              <strong>Email:</strong> admin@rvinternationaldmcc.com
            </p>
            <p>
              <strong>Phone:</strong> +971 4 558 6867
            </p>
            <p>
              <strong>Fax:</strong> +971 4 558 6889
            </p>
            <p>
              <strong>Office Hours:</strong> Monday – Saturday | 10:00 AM – 6:00
              PM (GST)
            </p>
            <p>
              <strong>Location:</strong> Unit No: 47-J, ALMAS Tower, Plot No:
              JLT-PH1-A0, Jumeirah Lakes Towers, Dubai, UAE
            </p>
          </div>
          <div className="form-card">
            <form>
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" placeholder="Full Name" />
              <label htmlFor="company">Company Name</label>
              <input id="company" name="company" placeholder="Company Name" />
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email Address"
              />
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
              />
              <label htmlFor="service">Service of Interest</label>
              <select id="service" name="service">
                <option>Secure Global Logistics</option>
                <option>Physical Precious Metals Trading</option>
                <option>Location Swaps</option>
                <option>Other</option>
              </select>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message"
              />
              <button className="btn btn-primary" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
