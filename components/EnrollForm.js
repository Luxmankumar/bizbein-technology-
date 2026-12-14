"use client";
import { useState } from "react";
import { programs, tracks } from "../lib/data";
import RecaptchaBox from "./RecaptchaBox";

export default function EnrollForm({ defaultProgram = "" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    program: defaultProgram || programs[0].title,
    track: tracks[0],
  });
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/training-enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Enrollment failed.");
      setStatus({
        type: "ok",
        text: "Enrollment received! Our training coordinator will call you within 1 working day.",
      });
      setForm({ ...form, name: "", email: "", phone: "", college: "" });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card form" onSubmit={onSubmit} aria-label="Training enrollment form">
      <h3>Enroll in this program</h3>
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
        required
        type="tel"
        aria-label="Phone or WhatsApp number"
        placeholder="Phone / WhatsApp number"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        aria-label="College or organization"
        placeholder="College / Organization (optional)"
        value={form.college}
        onChange={(e) => setForm({ ...form, college: e.target.value })}
      />
      <select
        aria-label="Select program"
        value={form.program}
        onChange={(e) => setForm({ ...form, program: e.target.value })}
      >
        {programs.map((p) => (
          <option key={p.slug} value={p.title}>
            {p.title} ({p.duration})
          </option>
        ))}
      </select>
      <select
        aria-label="Select track"
        value={form.track}
        onChange={(e) => setForm({ ...form, track: e.target.value })}
      >
        {tracks.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <RecaptchaBox onVerify={setRecaptchaToken} />
      <button className="btn" disabled={loading}>
        {loading ? "Submitting..." : "Submit enrollment"}
      </button>
      {status.text && (
        <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>
          {status.text}
        </p>
      )}
    </form>
  );
}
