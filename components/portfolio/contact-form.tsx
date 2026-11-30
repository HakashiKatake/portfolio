"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "The message could not be saved. Please try again or use the email link.");
      }
      form.reset();
      setStatus("sent");
    } catch (error) {
      setError(error instanceof Error ? error.message : "The message could not be saved. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={6} /></label>
      <button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      {status === "error" ? <p role="alert">{error}</p> : null}
      {status === "sent" ? <p role="status">Message sent.</p> : null}
    </form>
  );
}
