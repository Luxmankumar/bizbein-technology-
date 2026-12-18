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
  Megaphone,
  School,
  Settings,
  ShieldCheck,
  Smartphone,
  Sun,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "../components/MotionPrimitives";
import ProjectsShowcase from "../components/ProjectsShowcase";
import Reveal from "../components/Reveal";
import {
  clientLogos,
  placementStats,
  programs,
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

export default function Home() {
  return (
    <main>
      <section className="hero-dark">
        <div className="wrap">
          <div className="two">
            <div>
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

            <Reveal direction="right" delay={0.15}>
              <div className="hero-media">
                <Image
                  src="/images/hero-dev.jpg"
                  alt="BizBein software engineer building digital products"
                  width={620}
                  height={400}
                  priority
                  className="hero-photo"
                />
                <div className="hero-badge">
                  <Image
                    src="/images/bizbein-logo.svg"
                    alt="BizBein badge"
                    width={28}
                    height={28}
                  />
                  <span>BizBein Innovations</span>
                </div>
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
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug] || Globe;
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link href={`/services/${s.slug}`} className="card">
                  <div className="row" style={{ marginBottom: 12 }}>
                    <span className="icon-box">
                      <Icon size={20} color="var(--r)" />
                    </span>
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
          <div className="two" style={{ marginBottom: 28 }}>
            <Reveal direction="left">
              <small className="eyebrow">OUR TRAINING</small>
              <TextReveal text="Industry-Ready Training Programs" as="h2" />
              <p className="lead">
                Hands-on batches for B.Tech, BCA, and MCA students plus college
                FDPs in Zirakpur &amp; Tricity.
              </p>
            </Reveal>
            <Reveal direction="right" delay={0.08}>
              <Image
                src="/images/campus-training.jpg"
                alt="Students and mentor collaborating at BizBein training lab"
                width={560}
                height={330}
                className="training-hero-img"
              />
            </Reveal>
          </div>

          <div className="grid3">
            {programs.map((p, i) => {
              const Icon = programIcons[i] || GraduationCap;
              return (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <Link href={`/training/${p.slug}`} className="card">
                    <div className="row" style={{ marginBottom: 10 }}>
                      <span className="icon-box">
                        <Icon size={20} color="var(--r)" />
                      </span>
                      <small>{p.duration}</small>
                    </div>
                    <h3>{p.title}</h3>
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
                      <Icon size={24} style={{ marginBottom: 10 }} />
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </div>
                    <ArrowRight size={18} />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectsShowcase />

      <section className="wrap sec">
        <TextReveal text="Trusted by Businesses & Colleges" as="h2" />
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
                <p>“{t.quote}”</p>
                <small>
                  {t.name} · {t.role}
                </small>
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
