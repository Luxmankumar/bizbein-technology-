"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Building2,
  Code2,
  Cpu,
  Layers,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectStats, projects } from "../lib/data";
import { TextReveal } from "./MotionPrimitives";

const filters = [
  { label: "All Projects", Icon: null },
  { label: "E-Commerce", Icon: ShoppingCart },
  { label: "Cybersecurity", Icon: ShieldCheck },
  { label: "Robotics & IoT", Icon: Bot },
  { label: "AI & ML", Icon: Cpu },
  { label: "Web & App", Icon: Code2 },
  { label: "Other", Icon: Layers },
];

const categoryIcons = {
  "E-Commerce": ShoppingCart,
  Cybersecurity: ShieldCheck,
  "Robotics & IoT": Bot,
  "AI & ML": Cpu,
  "Web & App": Layers,
  Other: Code2,
};

const statIcons = [Code2, Users, Rocket, Building2];

export default function ProjectsShowcase() {
  const [active, setActive] = useState("All Projects");
  const reduced = useReducedMotion();

  const visible =
    active === "All Projects"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="sec projects-sec" id="projects">
      <div className="wrap">
        <div className="projects-head">
          <small className="eyebrow">OUR WORK</small>
          <TextReveal
            text="Real Projects, Real Impact"
            highlight="Real Impact"
            as="h2"
          />
          <p className="lead">
            A showcase of industry-focused solutions built by our team and
            students, solving real-world problems across multiple domains.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {filters.map(({ label, Icon }) => {
            const isOn = active === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isOn}
                className={`filter-pill ${isOn ? "on" : ""}`}
                onClick={() => setActive(label)}
              >
                {isOn && !reduced && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-pill-content">
                  {Icon && <Icon size={15} />}
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid3" style={{ marginTop: 22 }}>
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const Icon = categoryIcons[p.category] || Code2;
              return (
                <motion.article
                  key={p.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="proj-card"
                >
                  <div className="proj-img-wrap">
                    <Image
                      src={p.image}
                      alt={p.title}
                      width={420}
                      height={230}
                      className="proj-img"
                    />
                  </div>
                  <div className="proj-body">
                    <div className="proj-title-row">
                      <span className="icon-box">
                        <Icon size={20} color="var(--r)" />
                      </span>
                      <div style={{ flex: 1 }}>
                        <h3>{p.title}</h3>
                      </div>
                      <Link
                        href="/contact"
                        aria-label={`Inquire about ${p.title}`}
                        className="proj-arrow"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                    <p>{p.summary}</p>
                    <div className="tech-pills">
                      {p.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="proj-statbar">
          {projectStats.map(([num, label], i) => {
            const Icon = statIcons[i] || Code2;
            return (
              <div className="proj-stat-item" key={label}>
                <Icon size={26} color="var(--r)" />
                <div>
                  <b>{num}</b>
                  <span>{label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
