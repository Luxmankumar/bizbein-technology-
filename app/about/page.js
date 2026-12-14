import { Award, ExternalLink } from "lucide-react";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import { awards, clientLogos, company, team, testimonials } from "../../lib/data";

export const metadata = {
  title: "About & Awards",
  description:
    "Leadership, engineering team, 3 group branches, ISO & MSME recognition, client logos and testimonials for BizBein Innovations.",
};

export default function AboutPage() {
  return (
    <main className="wrap sec">
      <h1 className="h1">About BizBein Innovations</h1>
      <p className="lead">
        {company.name} is headquartered in {company.city} ({company.address}) and
        operates as one integrated group across {company.group.length} branches.
      </p>
      <ul className="tags">
        {company.group.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>

      <h2>Leadership &amp; Team</h2>
      <div className="grid3">
        {team.map((member, i) => (
          <Reveal key={member.name} delay={i * 0.05}>
            <div className="card">
              <Image
                src={member.photo}
                alt={`${member.name} — ${member.role}`}
                width={104}
                height={104}
                className="avatar"
              />
              <small style={{ display: "block", marginTop: 12 }}>{member.role}</small>
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--r)",
                  fontWeight: 600,
                  fontSize: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <ExternalLink size={15} /> LinkedIn Profile →
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <h2>Awards &amp; Recognition</h2>
      <div className="grid2">
        {awards.map((a) => (
          <div className="card" key={a.title}>
            <div className="row" style={{ marginBottom: 6 }}>
              <Award size={20} color="var(--r)" />
              <small>
                {a.issuer} · {a.year}
              </small>
            </div>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>

      <h2>Clients &amp; Campus Partners</h2>
      <div className="logos">
        {clientLogos.map((logo) => (
          <div className="logo-pill" key={logo.name}>
            <Image src={logo.src} alt={logo.name} width={150} height={42} />
          </div>
        ))}
      </div>

      <h2>What Clients &amp; Students Say</h2>
      <div className="grid2">
        {testimonials.map((t) => (
          <blockquote className="card" key={t.name} style={{ margin: 0 }}>
            <p>“{t.quote}”</p>
            <small>
              {t.name} · {t.role}
            </small>
          </blockquote>
        ))}
      </div>
    </main>
  );
}
