import { GraduationCap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EnrollForm from "../../components/EnrollForm";
import Reveal from "../../components/Reveal";
import { placementStats, programs, tracks } from "../../lib/data";

export const metadata = {
  title: "Training Programs",
  description:
    "1 week, 4 weeks, 45 days industrial training, 6 months advanced training, and college FDPs in Zirakpur, Punjab.",
};

export default function TrainingPage() {
  return (
    <main className="wrap sec">
      <div className="two" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="h1">Training programs</h1>
          <p className="lead">
            Summer, winter, 45-day industrial and 6-month advanced programs for
            students, plus Faculty Development Programs (FDPs) for colleges.
          </p>
        </div>
        <Image
          src="/images/campus-training.jpg"
          alt="BizBein Zirakpur practical engineering lab"
          width={540}
          height={320}
          style={{
            width: "100%",
            height: "auto",
            borderRadius: 16,
            objectFit: "cover",
          }}
        />
      </div>

      <div className="grid3" style={{ marginTop: 24 }}>
        {programs.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <Link href={`/training/${p.slug}`} className="card">
              <div className="row" style={{ marginBottom: 8 }}>
                <GraduationCap size={20} color="var(--r)" />
                <small>{p.duration}</small>
              </div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <span style={{ color: "var(--r)", fontWeight: 600, fontSize: 14 }}>
                View syllabus &amp; enroll →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h2>Placement &amp; student outcomes</h2>
        <div className="grid4">
          {placementStats.map(([num, label]) => (
            <div className="card" key={label}>
              <b style={{ fontSize: 26, color: "var(--r)" }}>{num}</b>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2>Tracks you can choose</h2>
        <div className="tags">
          {tracks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </Reveal>

      <section className="two" style={{ marginTop: 40 }}>
        <Reveal>
          <div className="card">
            <small>Certificate Verification</small>
            <h3>Already completed a batch?</h3>
            <p>
              Students and recruiters can verify BizBein industrial training and
              internship certificates online using the certificate ID.
            </p>
            <Link href="/verify-certificate" className="btn ghost sm">
              Verify a certificate
            </Link>
          </div>
          <div className="band" style={{ marginTop: 20 }}>
            <div>
              <h2>Bring a batch from your college</h2>
              <p style={{ margin: "6px 0 0", opacity: 0.9 }}>
                Custom on-campus bootcamps, FDPs &amp; MoUs.
              </p>
            </div>
            <Link className="btn white" href="/contact">
              Request college MoU
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <EnrollForm />
        </Reveal>
      </section>
    </main>
  );
}
