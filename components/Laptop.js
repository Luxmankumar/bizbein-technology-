"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Cpu, ShieldCheck, Smartphone } from "lucide-react";
import Image from "next/image";

const badges = [
  { Icon: Code2, label: "Next.js", cls: "c1", delay: 0 },
  { Icon: Cpu, label: "AI / ML", cls: "c2", delay: 0.6 },
  { Icon: ShieldCheck, label: "VAPT", cls: "c3", delay: 1.2 },
  { Icon: Smartphone, label: "Apps", cls: "c4", delay: 1.8 },
];

export default function Laptop() {
  const reduced = useReducedMotion();

  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-glow" />
      <motion.div
        className="laptop-wrap"
        animate={reduced ? undefined : { rotateY: [-14, 14, -14], rotateX: [6, 10, 6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        whileHover={reduced ? undefined : { scale: 1.04, rotateY: 0, rotateX: 4 }}
      >
        <div className="screen">
          <div className="cam-dot" />
          <em />
          <div className="screen-ui">
            <div className="screen-top">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span className="screen-url">bizbein.com · live</span>
            </div>
            <div className="screen-body">
              <Image
                src="/images/bizbein-logo.svg"
                alt=""
                width={38}
                height={38}
              />
              <b>BizBein</b>
              <div className="code-lines">
                <span>$ deploy --prod --zirakpur</span>
                <span className="ok">✓ 100+ Projects · 5,000+ Trained</span>
              </div>
            </div>
          </div>
        </div>
        <div className="base">
          <div className="trackpad" />
        </div>
      </motion.div>

      {badges.map(({ Icon, label, cls, delay }) => (
        <motion.div
          key={label}
          className={`chip ${cls}`}
          animate={reduced ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={20} />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
