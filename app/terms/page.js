import { company } from "../../lib/data";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <main className="wrap sec" style={{ maxWidth: 820 }}>
      <h1 className="h1">Terms of Service</h1>
      <p className="lead">Last updated: December 2026 · {company.name}</p>
      <div className="card">
        <h3>1. IT Services &amp; Deliverables</h3>
        <p>
          All client software, web, mobile, and cybersecurity engagements are
          governed by a mutually signed Statement of Work (SOW) specifying scope,
          timelines, and payment milestones.
        </p>
        <h3>2. Training Programs &amp; Certificates</h3>
        <p>
          Training certificates are issued upon completion of required attendance
          and project evaluation. Authenticity can be verified online via our
          certificate verification portal.
        </p>
        <h3>3. Governing Law</h3>
        <p>
          These terms are governed by the laws of India with jurisdiction in SAS
          Nagar (Mohali), Punjab. Questions? Reach out at {company.email}.
        </p>
      </div>
    </main>
  );
}
