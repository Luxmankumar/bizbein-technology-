"use client";
import { useState } from "react";
import RecaptchaBox from "../../components/RecaptchaBox";
import { company } from "../../lib/data";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Business enquiry",
    message: "",
  });
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setStatus({
        type: "ok",
        text: "Message sent! We will contact you within one working day.",
      });
      setForm({ name: "", email: "", phone: "", type: "Business enquiry", message: "" });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="wrap sec two">
      <div>
        <h1 className="h1">Contact us</h1>
        <p className="lead">
          Tell us what you need—IT product development, VAPT audit, or college
          training. We reply within one working day.
        </p>
        <p>
          <strong>Office:</strong> {company.address}
        </p>
        <p>
          <strong>Email:</strong> {company.email}
        </p>
        <p>
          <strong>Phone / WhatsApp:</strong> {company.phone}
        </p>
        <iframe
          title="BizBein Innovations Zirakpur Location"
          src={company.mapEmbedUrl}
          className="map-frame"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <form className="card form" onSubmit={onSubmit} aria-label="Contact form">
        <h3>Send us a message</h3>
        <input
          required
          aria-label="Full name"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          type="email"
          aria-label="Email address"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="tel"
          aria-label="Phone number"
          placeholder="Phone number (optional)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <select
          aria-label="Enquiry type"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option>Business enquiry</option>
          <option>Student training</option>
          <option>College / FDP</option>
          <option>Cybersecurity audit</option>
        </select>
        <textarea
          required
          rows="4"
          aria-label="Your message"
          placeholder="Tell us about your project, batch, or requirement"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <RecaptchaBox onVerify={setRecaptchaToken} />
        <button className="btn" disabled={loading}>
          {loading ? "Sending..." : "Send message"}
        </button>
        {status.text && (
          <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>
            {status.text}
          </p>
        )}
      </form>
    </main>
  );
}
