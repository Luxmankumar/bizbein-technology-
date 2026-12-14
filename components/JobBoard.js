"use client";
import { useState } from "react";
import RecaptchaBox from "./RecaptchaBox";

export default function JobBoard({ initialJobs }) {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [resume, setResume] = useState(null);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  async function onApply(e) {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const fd = new FormData();
      fd.append("jobId", selected.id);
      fd.append("jobTitle", selected.title);
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("note", form.note);
      fd.append("recaptchaToken", recaptchaToken);
      if (resume) fd.append("resume", resume);

      const res = await fetch("/api/applications", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit application.");

      setStatus({
        type: "ok",
        text: `Application submitted for ${selected.title}. We will reach out soon!`,
      });
      setForm({ name: "", email: "", phone: "", note: "" });
      setResume(null);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid2">
        {initialJobs.map((j) => (
          <div className="card" key={j.id}>
            <small>
              {j.type} · {j.place}
            </small>
            <h3>{j.title}</h3>
            <p>{j.about}</p>
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                setSelected(j);
                setStatus({ type: "", text: "" });
              }}
            >
              Apply now
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <form
          className="card form"
          style={{ marginTop: 28, maxWidth: 620 }}
          onSubmit={onApply}
          aria-label="Job application form"
        >
          <div className="row">
            <h3>Apply for {selected.title}</h3>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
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
            aria-label="Phone number"
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <label style={{ fontSize: 14, color: "var(--mut)" }}>
            Resume (PDF / DOC / DOCX, max 5 MB)
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files?.[0] || null)}
              style={{ marginTop: 6 }}
            />
          </label>
          <textarea
            rows="3"
            aria-label="Cover note or portfolio link"
            placeholder="Portfolio / GitHub / LinkedIn URL or brief note"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
          <RecaptchaBox onVerify={setRecaptchaToken} />
          <button className="btn" disabled={loading}>
            {loading ? "Uploading..." : "Submit application"}
          </button>
          {status.text && (
            <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>
              {status.text}
            </p>
          )}
        </form>
      )}
    </>
  );
}
