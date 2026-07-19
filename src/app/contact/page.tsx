//@ts-nocheck

"use client";

import { useState } from "react";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzSRvf76uqmDbybvCgayNcV60M1ejx20g4QWNbJBfppgPvwZ8sYq9T5a2aDiIvxHts2NA/exec"; // deploy Apps Script and paste URL here

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: any) {
    e.preventDefault();
    const formEl = e.currentTarget as HTMLFormElement;
    const form = new FormData(formEl);
    const params = new URLSearchParams();
    for (const [key, value] of form.entries()) {
      params.append(key, String(value));
    }

    setStatus("submitting");
    setErrorMessage(null);
    try {
      // Send URL-encoded form data so Apps Script can parse e.parameter reliably.
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      // Attempt to read response text for diagnostics
      let text = "";
      try {
        text = await res.text();
      } catch (e) {
        console.warn("Could not read response text", e);
      }

      if (!res.ok) {
        console.error("Non-OK response", res.status, text);
        setErrorMessage(text || `Status ${res.status}`);
        setStatus("error");
        return;
      }

      // If server returns JSON with {status: 'error'}, treat as error
      try {
        const j = JSON.parse(text || "{}");
        if (j && j.status === "error") {
          console.error("Server error response:", j);
          setErrorMessage(j.message || "Server error");
          setStatus("error");
          return;
        }
      } catch (err) {
        // not JSON — continue
      }

      // Success
      console.info("Submission response:", text);
      setStatus("success");
      try {
        formEl.reset();
      } catch (err) {
        console.warn("Could not reset form element", err);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(String(err.message || err));
      setStatus("error");
    }
  }

  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Contact Us</p>
        <h1 className="heading" style={{ fontSize: "2.4rem" }}>
          Get in touch with the RV International team.
        </h1>

        <div className="contact-grid" style={{ marginTop: "1.8rem" }}>
          <div className="contact-left">
            <div
              style={{
                borderRadius: "0.8rem",
                overflow: "hidden",
                border: "1px solid rgba(212,168,67,0.12)",
              }}
            >
              <iframe
                title="RV International location"
                src="https://www.google.com/maps?cid=12109023144359378908&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>

            <div style={{ marginTop: "1rem" }}>
              <div className="form-card" style={{ padding: "1.2rem" }}>
                <h3 style={{ marginTop: 0 }}>General Enquiries</h3>
                <p>
                  For business enquiries, partnership opportunities, or service
                  information, please contact our team:
                </p>
                <ul
                  style={{ listStyle: "none", padding: 0, marginTop: "0.8rem" }}
                >
                  <li
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "center",
                      marginBottom: "0.6rem",
                    }}
                  >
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
                    <span>
                      <strong>Email:</strong> admin@rvinternationaldmcc.com
                    </span>
                  </li>
                  <li
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "center",
                      marginBottom: "0.6rem",
                    }}
                  >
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
                    <span>
                      <strong>Phone:</strong> +971 4 558 6867 · F: +971 4 558
                      6889
                    </span>
                  </li>
                  <li
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "center",
                    }}
                  >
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
                    <span>
                      <strong>Office Hours:</strong> Monday – Saturday | 10:00
                      AM – 6:00 PM (GST)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="form-card" style={{ marginTop: "1rem" }}>
                <h3 style={{ marginTop: 0 }}>Our Location</h3>
                <address style={{ fontStyle: "normal", lineHeight: 1.6 }}>
                  RV International FZCO
                  <br />
                  Unit No: 47-J, ALMAS Tower
                  <br />
                  Plot No: JLT-PH1-A0
                  <br />
                  Jumeirah Lakes Towers
                  <br />
                  Dubai, UAE, P.O.Box: 357520
                </address>
              </div>
            </div>
          </div>

          <div>
            <div className="form-card">
              <h3 style={{ marginTop: 0 }}>Send us a Message</h3>
              <form onSubmit={handleSubmit}>
                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" placeholder="Full Name" />
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@company.com"
                />
                <label htmlFor="phone">Phone Number (Optional)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                />
                <label htmlFor="address">Address (Optional)</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Company or street address"
                />
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                />
                <div style={{ marginTop: "0.6rem" }}>
                  <button
                    className="btn btn-primary"
                    type="submit"
                    style={{ marginTop: "0.5rem" }}
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>
                  {status === "success" && (
                    <span style={{ marginLeft: "0.8rem", color: "#9ed48a" }}>
                      Message sent — thank you.
                    </span>
                  )}
                  {status === "error" && (
                    <span style={{ marginLeft: "0.8rem", color: "#f39c9c" }}>
                      Submission failed. Please try again later.
                      {errorMessage && (
                        <div style={{ marginTop: 6, fontSize: "0.9rem" }}>
                          <em>{errorMessage}</em>
                        </div>
                      )}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
