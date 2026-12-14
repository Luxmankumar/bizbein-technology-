import {
  Brain,
  Globe,
  GraduationCap,
  Megaphone,
  Settings,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Laptop from "../components/Laptop";
import Reveal from "../components/Reveal";
import {
  clientLogos,
  placementStats,
  programs,
  projects,
  services,
  stats,
  testimonials,
} from "../lib/data";

const serviceIcons = {
  "web-development": Globe,
  "mobile-app-development": Smartphone,
  "custom-software": Settings,
  "ai-machine-learning": Brain,
  cybersecurity: ShieldCheck,
  "business-automation": Workflow,
  "digital-marketing": Megaphone,
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap two">
          <div>
            <h1>
              Build digital products.
              <br />
              Develop <span>future talent.</span>
            </h1>
            <p className="lead">
              We build websites, apps, AI tools and secure software for businesses,
              and train students and faculty with live project-based programs in
              Zirakpur, Punjab.
            </p>
            <div className="cta">
              <Link className="btn" href="/services">
                Explore IT services
              </Link>
              <Link className="btn ghost" href="/training">
                Browse training programs
              </Link>
            </div>
          </div>
          <Laptop />
        </div>
      </section>

      <section className="wrap statbar" aria-label="Company impact statistics">
        {stats.map(([n, l]) => (
          <div key={l}>
            <b>{n}</b>
            <span>{l}</span>
          </div>
        ))}
      </section>

      <section className="wrap sec">
        <h2>End-to-end digital solutions</h2>
        <div className="grid3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug] || Globe;
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link href={`/services/${s.slug}`} className="card">
                  <div className="row" style={{ marginBottom: 8 }}>
                    <Icon size={22} color="var(--r)" />
                    <small>{s.timeline}</small>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="tint">
        <div className="wrap sec">
          <Reveal>
            <div className="two" style={{ marginBottom: 24 }}>
              <div>
                <h2>Industry-ready training programs</h2>
                <p className="lead">
                  Hands-on batches for B.Tech, BCA, and MCA students plus college
                  FDPs in Zirakpur &amp; Tricity.
                </p>
              </div>
              <Image
                src="/images/campus-training.jpg"
                alt="Students and mentor collaborating at BizBein training lab"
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
          </Reveal>
          <div className="grid3">
            {programs.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link href={`/training/${p.slug}`} className="card">
                  <div className="row" style={{ marginBottom: 8 }}>
                    <GraduationCap size={20} color="var(--r)" />
                    <small>{p.duration}</small>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <Reveal>
          <h2>Student placement &amp; career outcomes</h2>
          <div className="grid4" style={{ marginTop: 16 }}>
            {placementStats.map(([num, label]) => (
              <div className="card" key={label}>
                <b style={{ fontSize: 28, color: "var(--r)" }}>{num}</b>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="wrap sec">
        <h2>Solutions for every stakeholder</h2>
        <div className="grid3">
          {[
            ["For businesses", "Product development, security and automation.", "/services"],
            ["For students", "Learn, build real projects and get career-ready.", "/training"],
            ["For colleges", "Industry collaboration, FDPs and hackathons.", "/contact"],
          ].map(([t, d, h], i) => (
            <Link key={t} href={h} className={"stake s" + i}>
              <h3>{t}</h3>
              <p>{d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <h2>Real projects, real impact</h2>
        <div className="grid3">
          {projects.map((p) => (
            <div className="card" key={p.title}>
              <small>{p.category}</small>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <h2>Trusted by businesses &amp; colleges</h2>
        <div className="logos">
          {clientLogos.map((logo) => (
            <div className="logo-pill" key={logo.name}>
              <Image src={logo.src} alt={logo.name} width={150} height={42} />
            </div>
          ))}
        </div>
        <div className="grid2" style={{ marginTop: 22 }}>
          {testimonials.slice(0, 2).map((t) => (
            <blockquote className="card" key={t.name} style={{ margin: 0 }}>
              <p>“{t.quote}”</p>
              <small>
                {t.name} · {t.role}
              </small>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="band">
          <h2>Let&apos;s build something great together.</h2>
          <Link className="btn white" href="/contact">
            Get a free consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
