"use client";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useCallback, useEffect, useState } from "react";
import { clientAuth, isFirebaseClientConfigured } from "../../lib/firebaseClient";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [creds, setCreds] = useState({ email: "", password: "" });
  const [overview, setOverview] = useState({
    jobs: [],
    enquiries: [],
    applications: [],
    enrollments: [],
    certificates: [],
  });
  const [jobForm, setJobForm] = useState({
    title: "",
    type: "Full-time",
    place: "Zirakpur",
    about: "",
  });
  const [certForm, setCertForm] = useState({
    id: "",
    studentName: "",
    program: "45 Days Industrial Training",
    track: "Full Stack (MERN)",
    grade: "A+",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchOverview = useCallback(async (currentUser) => {
    if (!currentUser) return;
    setLoading(true);
    setError("");
    try {
      const token = await currentUser.getIdToken();
      const res = await fetch("/api/admin/overview", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unauthorized");
      setOverview(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!clientAuth) return;
    return onAuthStateChanged(clientAuth, (u) => {
      setUser(u);
      if (u) fetchOverview(u);
    });
  }, [fetchOverview]);

  async function handleLogin(e) {
    e.preventDefault();
    if (!clientAuth) return;
    setError("");
    try {
      await signInWithEmailAndPassword(clientAuth, creds.email, creds.password);
    } catch (err) {
      setError(err.message);
    }
  }

  async function authFetch(url, options = {}) {
    const token = await user.getIdToken();
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  async function addJob(e) {
    e.preventDefault();
    try {
      await authFetch("/api/jobs", { method: "POST", body: JSON.stringify(jobForm) });
      setJobForm({ title: "", type: "Full-time", place: "Zirakpur", about: "" });
      fetchOverview(user);
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeJob(id) {
    try {
      await authFetch(`/api/jobs?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      fetchOverview(user);
    } catch (err) {
      setError(err.message);
    }
  }

  async function issueCertificate(e) {
    e.preventDefault();
    try {
      await authFetch("/api/verify-certificate", {
        method: "POST",
        body: JSON.stringify(certForm),
      });
      setCertForm({ ...certForm, id: "", studentName: "" });
      fetchOverview(user);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!isFirebaseClientConfigured) {
    return (
      <main className="wrap sec">
        <h1 className="h1">Admin Portal</h1>
        <div className="card">
          <h3>Firebase Auth Configuration Required</h3>
          <p>
            Set <code>NEXT_PUBLIC_FIREBASE_*</code> and <code>FIREBASE_*</code>{" "}
            variables in <code>.env.local</code> (see <code>.env.example</code>) to
            enable Firebase Authentication and protected Firestore admin routes.
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="wrap sec" style={{ maxWidth: 460 }}>
        <h1 className="h1">Admin Login</h1>
        <form className="card form" onSubmit={handleLogin}>
          <input
            required
            type="email"
            placeholder="Admin email"
            value={creds.email}
            onChange={(e) => setCreds({ ...creds, email: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={creds.password}
            onChange={(e) => setCreds({ ...creds, password: e.target.value })}
          />
          <button className="btn">Sign in</button>
          {error && <p className="msg-err">{error}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="wrap sec">
      <div className="row">
        <div>
          <h1 className="h1">Admin Dashboard</h1>
          <p className="lead">Signed in as {user.email}</p>
        </div>
        <button className="btn ghost sm" onClick={() => signOut(clientAuth)}>
          Sign out
        </button>
      </div>

      {error && <p className="msg-err">{error}</p>}
      {loading && <p>Refreshing data...</p>}

      <div className="two" style={{ marginTop: 24 }}>
        <form className="card form" onSubmit={addJob}>
          <h3>Post a Job Opening</h3>
          <input
            required
            placeholder="Job title"
            value={jobForm.title}
            onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
          />
          <div className="grid2">
            <input
              placeholder="Type (Full-time / Intern)"
              value={jobForm.type}
              onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
            />
            <input
              placeholder="Location"
              value={jobForm.place}
              onChange={(e) => setJobForm({ ...jobForm, place: e.target.value })}
            />
          </div>
          <textarea
            rows="2"
            placeholder="Short role description"
            value={jobForm.about}
            onChange={(e) => setJobForm({ ...jobForm, about: e.target.value })}
          />
          <button className="btn sm">Post job</button>
        </form>

        <form className="card form" onSubmit={issueCertificate}>
          <h3>Issue Training Certificate</h3>
          <input
            required
            placeholder="Certificate ID (e.g. BB-2026-1004)"
            value={certForm.id}
            onChange={(e) => setCertForm({ ...certForm, id: e.target.value })}
          />
          <input
            required
            placeholder="Student full name"
            value={certForm.studentName}
            onChange={(e) => setCertForm({ ...certForm, studentName: e.target.value })}
          />
          <div className="grid2">
            <input
              placeholder="Program"
              value={certForm.program}
              onChange={(e) => setCertForm({ ...certForm, program: e.target.value })}
            />
            <input
              placeholder="Track"
              value={certForm.track}
              onChange={(e) => setCertForm({ ...certForm, track: e.target.value })}
            />
          </div>
          <button className="btn sm">Issue certificate</button>
        </form>
      </div>

      <h2>Active Jobs ({overview.jobs.length})</h2>
      <div className="grid2">
        {overview.jobs.map((j) => (
          <div className="card row" key={j.id}>
            <div>
              <strong>{j.title}</strong>
              <p>
                {j.type} · {j.place}
              </p>
            </div>
            <button className="btn ghost sm" onClick={() => removeJob(j.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <h2>Recent Enquiries ({overview.enquiries.length})</h2>
      <div className="grid2">
        {overview.enquiries.map((q) => (
          <div className="card" key={q.id}>
            <small>{q.type}</small>
            <h4>
              {q.name} ({q.email})
            </h4>
            <p>{q.message}</p>
          </div>
        ))}
      </div>

      <h2>Job Applications ({overview.applications.length})</h2>
      <div className="grid2">
        {overview.applications.map((a) => (
          <div className="card" key={a.id}>
            <small>{a.jobTitle}</small>
            <h4>
              {a.name} · {a.phone}
            </h4>
            <p>{a.email}</p>
            {a.resumeUrl && (
              <a
                href={a.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--r)", fontWeight: 600 }}
              >
                Download Resume →
              </a>
            )}
          </div>
        ))}
      </div>

      <h2>Training Enrollments ({overview.enrollments.length})</h2>
      <div className="grid2">
        {overview.enrollments.map((en) => (
          <div className="card" key={en.id}>
            <small>{en.program}</small>
            <h4>
              {en.name} ({en.track})
            </h4>
            <p>
              {en.email} · {en.phone} · {en.college || "—"}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
