"use client";

import { useState } from "react";
import { Card, Input, TextArea } from "pixel-retroui";
import WebPageIntro from "@/components/web-world/WebPageIntro";
import WebLinkButton from "@/components/web-world/WebLinkButton";
import Reveal from "@/components/simple-site/Reveal";
import { WEB_CARD_PROPS } from "@/components/web-world/theme";

export default function WebContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setStatusMessage("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage("Failed to send message. Please try again or reach out via email.");
      console.error(error);
    }
  };

  return (
    <div>
      <WebPageIntro
        label="Contact"
        title="Let's Build Something"
        summary="Interested in working together? Have a project in mind? Drop me a message and let's discuss how we can collaborate."
      />

      <section className="web-world-section">
        <div className="web-world-two-col">
          <Reveal>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <form onSubmit={handleSubmit} className="web-world-card-content">
                <p className="web-world-kicker">Send a Message</p>

                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="simple-contact-input"
                />

                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="simple-contact-input"
                />

                <TextArea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="simple-contact-textarea"
                  rows={6}
                />

                <button
                  type="submit"
                  className="simple-retro-button"
                  style={{
                    background: "#0891b2",
                    color: "#fff",
                    border: "2px solid #06b6d4",
                    padding: "0.75rem 1.5rem",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    textTransform: "uppercase",
                    fontWeight: "bold",
                  }}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <p className="simple-form-status simple-form-status-success">{statusMessage}</p>
                )}
                {status === "error" && (
                  <p className="simple-form-status simple-form-status-error">{statusMessage}</p>
                )}
              </form>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card {...WEB_CARD_PROPS} className="web-world-retro-card">
              <div className="web-world-card-content">
                <p className="web-world-kicker">Get In Touch</p>
                <h3 className="web-world-card-title">Open to Opportunities</h3>
                <p className="web-world-card-text">
                  Currently available for full-time, contract, or freelance work in backend systems, 
                  full-stack development, and AI engineering.
                </p>
                <p className="web-world-card-text">
                  Prefer working with teams that value production quality, clean architecture, 
                  and continuous learning.
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
