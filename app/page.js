import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  FolderGit2,
  Globe,
  GraduationCap,
  Home as HomeIcon,
  Megaphone,
  School,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sun,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "../components/MotionPrimitives";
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

const programIcons = [Calendar, Code2, Briefcase, GraduationCap, Sun, Users];
const heroStatIcons = [FolderGit2, Users, School, Building2];
const placementIcons = [TrendingUp, Building2, Award, Code2];
const projectIcons = [Wallet, HomeIcon, ShieldAlert];

export default function Home() {
  const topServices = services.slice(0, 3);
  const bottomServices = services.slice(3, 7);

  return (
    <main>
      <section className="hero-dark">
        <Image
          src="/images/hero-dev.jpg"
          alt="BizBein engineering team workspace"
          fill
          priority
          className="hero-bg-img"
        />
        <div className="hero-scrim" />
        <div className="wrap">
          <div className="hero-inner">
            <TextReveal
              text="Build Digital Products. Develop Future Talent."
              highlight="Future Talent."
              as="h1"
            />
            <Reveal delay={0.18}>
              <p className="lead">
                We build websites, apps, AI tools and secure software for
                businesses, and train students and faculty with live
                project-based programs in Zirakpur, Punjab.
              </p>
              <div className="cta">
                <Link className="btn" href="/services">
                  Explore IT Services <ArrowRight size={17} />
                </Link>
                <Link className="btn ghost-dark" href="/training">
                  Browse Training Programs
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="hero-stats" aria-label="Company impact statistics">
              {stats.map(([num, label], i) => {
                const Icon = heroStatIcons[i] || Code2;
                return (
                  <div className="hero-stat" key={label}>
                    <Icon size={24} color="#ff4d5a" />
                    <div>
                      <b>{num}</b>
                      <span>{label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap sec">
        <small className="eyebrow">OUR SERVICES</small>
        <TextReveal text="End-to-end Digital Solutions" as="h2" />
        <p className="lead" style={{ marginBottom: 24 }}>
          From product development to security and automation, we help businesses
          and institutions build, scale and innovate with technology.
        </p>

        <div className="grid3">
          {topServices.map((s, i) => {
            const Icon = serviceIcons[s.slug] || Globe;
            return (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link href={`/services/${s.slug}`} className="card">
                  <Icon size={24} color="var(--r)" style={{ marginBottom: 10 }} />
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="grid4" style={{ marginTop: 18 }}>
          {bottomServices.map((s, i) => {
            const Icon = serviceIcons[s.slug] || Globe;
            return (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link href={`/services/${s.slug}`} className="card">
                  <Icon size={24} color="var(--r)" style={{ marginBottom: 10 }} />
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
          <div className="training-split">
            <Reveal direction="left">
              <small className="eyebrow">OUR TRAINING</small>
              <TextReveal text="Industry-Ready Training Programs" as="h2" />
              <p className="lead">
                Hands-on batches for B.Tech, BCA, and MCA students plus college
                FDPs in Zirakpur &amp; Tricity.
              </p>
            </Reveal>
            <Reveal direction="right" delay={0.08}>
              <div className="training-diagonal">
                <Image
                  src="/images/campus-training.jpg"
                  alt="Students and mentor collaborating at BizBein training lab"
                  width={560}
                  height={320}
                  className="training-hero-img"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid3">
            {programs.map((p, i) => {
              const Icon = programIcons[i] || GraduationCap;
              return (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <Link href={`/training/${p.slug}`} className="card">
                    <div className="prog-head">
                      <span className="icon-box">
                        <Icon size={20} color="var(--r)" />
                      </span>
                      <div>
                        <h3 style={{ margin: 0 }}>{p.title}</h3>
                        <small>{p.duration}</small>
                      </div>
                    </div>
                    <p>{p.summary}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap">
          <TextReveal text="Student Placement & Career Outcomes" as="h2" />
          <div className="grid4">
            {placementStats.map(([num, label], i) => {
              const Icon = placementIcons[i] || TrendingUp;
              return (
                <Reveal key={label} delay={i * 0.06}>
                  <div className="glass-card">
                    <Icon size={22} color="#ff4d5a" />
                    <b>{num}</b>
                    <p>{label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ marginTop: 44 }}>
            <TextReveal text="Solutions for Every Stakeholder" as="h2" />
            <div className="grid3">
              {[
                [
                  "For Businesses",
                  "Product development, security and automation.",
                  "/services",
                  Building2,
                ],
                [
                  "For Students",
                  "Learn, build real projects and get career-ready.",
                  "/training",
                  GraduationCap,
                ],
                [
                  "For Colleges",
                  "Industry collaboration, FDPs and hackathons.",
                  "/contact",
                  School,
                ],
              ].map(([title, desc, href, Icon], i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <Link href={href} className={`stake s${i}`}>
                    <div>
                      <div className="row" style={{ justifyContent: "flex-start", gap: 10, marginBottom: 8 }}>
                        <Icon size={22} />
                        <h3 style={{ margin: 0 }}>{title}</h3>
                      </div>
                      <p>{desc}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <ArrowRight size={18} />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <small className="eyebrow">OUR WORK</small>
        <TextReveal text="Real Projects, Real Impact" as="h2" />
        <p className="lead" style={{ marginBottom: 24 }}>
          Live products built by our team and students to solve real-world problems.
        </p>
        <div className="grid3">
          {projects.map((p, i) => {
            const Icon = projectIcons[i] || Code2;
            return (
              <Reveal key={p.id} delay={i * 0.06}>
                <Link href="/contact" className="work-card">
                  <div>
                    <div className="work-head">
                      <span
                        className="icon-box"
                        style={{
                          background: `${p.accent}18`,
                          borderColor: `${p.accent}44`,
                        }}
                      >
                        <Icon size={20} color={p.accent} />
                      </span>
                      <div>
                        <small style={{ color: p.accent, fontWeight: 700 }}>
                          {p.category}
                        </small>
                        <h3>{p.title}</h3>
                      </div>
                    </div>
                    <p style={{ color: "var(--mut)", margin: 0, fontSize: 14 }}>
                      {p.summary}
                    </p>
                  </div>
                  <div className="work-img-box">
                    <Image
                      src={p.image}
                      alt={p.title}
                      width={400}
                      height={240}
                      className="work-img"
                    />
                    <span className="work-arrow">
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 20 }}>
        <div style={{ textAlign: "center" }}>
          <TextReveal text="Trusted by Businesses & Colleges" as="h2" />
        </div>
        <div className="logos">
          {clientLogos.map((logo) => (
            <div className="logo-pill" key={logo.name}>
              <Image src={logo.src} alt={logo.name} width={150} height={42} />
            </div>
          ))}
        </div>
        <div className="grid2" style={{ marginTop: 22 }}>
          {testimonials.slice(0, 2).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <blockquote className="card" style={{ margin: 0 }}>
                <p style={{ color: "var(--ink)" }}>“{t.quote}”</p>
                <div className="testi-foot">
                  <Image
                    src={i === 0 ? "/images/md-portrait.jpg" : "/images/trainer-portrait.jpg"}
                    alt={t.name}
                    width={42}
                    height={42}
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div style={{ flex: 1 }}>
                    <strong style={{ display: "block", fontSize: 14 }}>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                  <ArrowRight size={16} color="var(--r)" />
                </div>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <div className="band">
            <div>
              <h2>Let&apos;s Build Something Great Together.</h2>
              <p style={{ margin: "6px 0 0", opacity: 0.9 }}>
                Discuss your project, training or partnership with our team.
              </p>
            </div>
            <Link className="btn white" href="/contact">
              Get a Free Consultation <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
