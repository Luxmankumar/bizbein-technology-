"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function VerifyContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const [certId, setCertId] = useState(initialId);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(idToCheck) {
    const clean = idToCheck.trim();
    if (!clean) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(
        `/api/verify-certificate?id=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.found) {
        setError(`No verified certificate found for ID "${clean}".`);
      } else {
        setResult(data.certificate);
      }
    } catch {
      setError("Unable to verify certificate right now.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialId) lookup(initialId);
  }, [initialId]);

  return (
    <main className="wrap sec" style={{ maxWidth: 680 }}>
      <h1 className="h1">Verify Certificate</h1>
      <p className="lead">
        Enter a BizBein training or internship certificate ID (try{" "}
        <code>BB-2026-1001</code>) to verify authenticity.
      </p>

      <form
        className="card row"
        style={{ marginTop: 20 }}
        onSubmit={(e) => {
          e.preventDefault();
          lookup(certId);
        }}
      >
        <input
          required
          aria-label="Certificate ID"
          placeholder="e.g. BB-2026-1001"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
        />
        <button className="btn sm" disabled={loading}>
          {loading ? "Checking..." : "Verify"}
        </button>
      </form>

      {error && (
        <p role="status" className="msg-err" style={{ marginTop: 16 }}>
          {error}
        </p>
      )}

      {result && (
        <div className="card" style={{ marginTop: 20 }}>
          <span className="badge">{result.status || "Verified"}</span>
          <h3 style={{ marginTop: 10 }}>{result.studentName}</h3>
          <p>
            <strong>Certificate ID:</strong> {result.id}
          </p>
          <p>
            <strong>Program:</strong> {result.program}
          </p>
          <p>
            <strong>Track:</strong> {result.track || "General"}
          </p>
          <p>
            <strong>Issued Date:</strong> {result.issuedAt} ·{" "}
            <strong>Grade:</strong> {result.grade || "A"}
          </p>
        </div>
      )}
    </main>
  );
}

export default function VerifyCertificatePage() {
  return (
    <Suspense fallback={<main className="wrap sec">Loading verifier...</main>}>
      <VerifyContent />
    </Suspense>
  );
}
