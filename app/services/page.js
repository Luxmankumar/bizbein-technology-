import {
  Brain,
  Globe,
  Megaphone,
  Settings,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { services } from "../../lib/data";

const serviceIcons = {
  "web-development": Globe,
  "mobile-app-development": Smartphone,
  "custom-software": Settings,
  "ai-machine-learning": Brain,
  cybersecurity: ShieldCheck,
  "business-automation": Workflow,
  "digital-marketing": Megaphone,
};

export const metadata = {
  title: "IT Services",
  description:
    "Web development, mobile apps, custom software, AI/ML, cybersecurity VAPT, business automation and digital marketing.",
};

export default function ServicesPage() {
  return (
    <main className="wrap sec">
      <h1 className="h1">IT services</h1>
      <p className="lead">
        Each engagement starts with a scoping call and a written plan with timeline,
        milestones, and transparent pricing.
      </p>
      <div className="grid2" style={{ marginTop: 24 }}>
        {services.map((s, i) => {
          const Icon = serviceIcons[s.slug] || Globe;
          return (
            <Reveal key={s.slug} delay={i * 0.04}>
              <Link href={`/services/${s.slug}`} className="card">
                <div className="row" style={{ marginBottom: 8 }}>
                  <Icon size={22} color="var(--r)" />
                  <small>Typical timeline: {s.timeline}</small>
                </div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <span style={{ color: "var(--r)", fontWeight: 600, fontSize: 14 }}>
                  View deliverables →
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <div className="band">
        <h2>Need a custom scope or quote?</h2>
        <Link className="btn white" href="/contact">
          Tell us your requirement
        </Link>
      </div>
    </main>
  );
}
