"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, BrainCircuit, Code2, Cpu } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { COARSE_OR_NARROW, REDUCED_MOTION, useMediaQuery } from "@/lib/use-media-query";
import { RevealItem, RevealText } from "@/components/motion/reveal";
import { VelocitySkew } from "@/components/motion/velocity-skew";

// 3D Tilt Profile Card Component
function TiltProfileCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-sm aspect-[4/5] rounded-3xl [perspective:1000px] cursor-pointer"
    >
      <div className="w-full h-full" style={{ transform: "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

export function About() {
  // Phones and reduced-motion users get static cards: the looping drift costs
  // battery and makes the stacked mobile layout look unsettled.
  const isTouchOrNarrow = useMediaQuery(COARSE_OR_NARROW);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION);
  const animate = !isTouchOrNarrow && !prefersReducedMotion;

  const domains = [
    {
      icon: BrainCircuit,
      title: "Generative AI",
      tag: "SPECIALIZATION",
      description:
        "My honours specialisation, taken with IBM, where I am learning how foundation models work and how to apply them.",
      floatingAnimation: {
        y: [0, -12, 0],
        rotate: [-1, 1, -1],
        transition: {
          duration: 4.2,
          ease: "easeInOut" as const,
          repeat: Infinity,
        },
      },
    },
    {
      icon: Code2,
      title: "C Programming",
      tag: "FOUNDATIONS",
      description:
        "C is my base for programming logic and problem solving.",
      floatingAnimation: {
        y: [0, 10, 0],
        rotate: [1, -1.5, 1],
        transition: {
          duration: 5.1,
          delay: 0.5,
          ease: "easeInOut" as const,
          repeat: Infinity,
        },
      },
    },
    {
      icon: Cpu,
      title: "Arduino & Hardware",
      tag: "BUILDING",
      description:
        "Working with Arduino, and with my Design Thinking project, Oil Grader, which grades used cooking oil with sensors.",
      floatingAnimation: {
        y: [0, -8, 0],
        rotate: [-0.5, 1, -0.5],
        transition: {
          duration: 3.8,
          delay: 1.0,
          ease: "easeInOut" as const,
          repeat: Infinity,
        },
      },
    },
  ];

  const facts: [string, string][] = [
    ["Studying", "B.Tech CSE (AI & ML) Hons., Generative AI with IBM"],
    ["College", "Unitedworld Institute of Technology, Karnavati University"],
    ["Working with", "C, Arduino"],
  ];

  const record: [string, string][] = [
    ["Smart India Hackathon 2026", "Team project VAJRA, an on-premise agentic AI workbench for confidential industrial work. Selected among the Top 80."],
    ["Design Thinking & Innovation", "Team project: Oil Grader, a grader and collector for used cooking oil."],
    ["Gujarat Gyan Guru Quiz (G3Q) 3.0", "Certificate of participation, College/University category, week 3, 7 Oct 2026."],
  ];

  return (
    <section
      id="about"
      className="relative w-full md:min-h-screen flex flex-col justify-center py-20 sm:py-24 md:py-40 lg:py-48 border-t border-line-faint overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-radial from-ambient-3 via-ambient-2 to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Section Header — the bust sweeps in behind this on desktop */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-24">
          <RevealItem className="mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-fill border border-line text-xs font-medium tracking-wide text-fg-secondary">
              Who I Am &amp; How I Learn
            </span>
          </RevealItem>
          <VelocitySkew max={2}>
            <RevealText
              as="h2"
              className="font-display text-[clamp(2.25rem,10vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-fg mb-6"
              lines={["ABOUT", "ME."]}
            />
          </VelocitySkew>
          {/* A soft scrim keeps the paragraph legible over the model. */}
          <RevealItem
            as="p"
            delay={0.15}
            className="relative text-base sm:text-lg md:text-xl text-fg-soft font-normal leading-relaxed scene:[text-shadow:0_0_24px_var(--bg),0_0_8px_var(--bg)]"
          >
            I’m a first-year B.Tech Computer Science (AI &amp; ML) Hons. student at UIT, Karnavati University, specialising in Generative AI with IBM. I work with C and Arduino.
            <br />
            <br />
            At Smart India Hackathon 2026 I was part of VAJRA, an on-premise AI project selected among the Top 80, and for Design Thinking and Innovation I’m working on Oil Grader, a project that grades used cooking oil.
          </RevealItem>
        </div>

        {/* Centerpiece Layout: 3D Tilt Portrait & Floating Glass Domain Badges */}
        <div
          data-scene-anchor="about-grid"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center max-w-5xl mx-auto mb-12 sm:mb-20"
        >
          
          {/* Left: 3D Tilt Portrait Glass Card */}
          <RevealItem className="lg:col-span-5 flex justify-center">
            <TiltProfileCard>
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-line bg-surface shadow-2xl group">
                <Image
                  src="/images/profile-about.jpg"
                  alt="Dhairya Patel at Dandi Kutir, Gandhinagar"
                  fill
                  priority
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                {/* Sits over the photo's dark gradient in both themes, so its colours stay constant. */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-zinc-300 font-medium">Dhairya Patel</div>
                    <div className="text-sm font-semibold text-white">B.Tech CSE (AI &amp; ML)</div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </div>
            </TiltProfileCard>
          </RevealItem>

          {/* Right: 3 Floating Domain Cards with Asynchronous Sinusoidal Drift */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {domains.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealItem key={idx} delay={0.1 + idx * 0.1}>
                <VelocitySkew max={1.5}>
                <motion.div
                  animate={animate ? item.floatingAnimation : undefined}
                  className="glass-card p-5 sm:p-6 md:p-7 flex items-start gap-4 sm:gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-fill border border-line flex items-center justify-center text-fg-soft group-hover:text-accent-text-strong group-hover:border-accent-line transition-colors shrink-0">
                    <Icon size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-fg group-hover:text-accent-text transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-fill text-fg-secondary border border-line">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
                </VelocitySkew>
                </RevealItem>
              );
            })}
          </div>

        </div>

        {/* Facts and record */}
        <RevealItem className="relative max-w-3xl mx-auto mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left scene:[text-shadow:0_0_24px_var(--bg),0_0_8px_var(--bg)]">
          <dl className="space-y-3">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-line-faint pb-3">
                <dt className="text-[11px] uppercase tracking-widest text-fg-muted font-medium">{label}</dt>
                <dd className="text-sm sm:text-base text-fg-soft mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <span className="text-[11px] uppercase tracking-widest text-fg-muted font-medium">
              Activities &amp; Certificates
            </span>
            <ul className="mt-3 space-y-3">
              {record.map(([title, detail]) => (
                <li key={title} className="border-b border-line-faint pb-3">
                  <div className="text-sm sm:text-base font-semibold text-fg">{title}</div>
                  <p className="text-sm text-fg-secondary leading-relaxed mt-1">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </RevealItem>

        {/* Bottom Call to Action */}
        <RevealItem delay={0.1} className="flex justify-center items-center gap-4">
          <a
            href="#contact"
            className="pill-btn pill-btn-primary group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href="https://www.linkedin.com/in/dhairya-patel-2ba719433"
            target="_blank"
            rel="noreferrer"
            className="pill-btn pill-btn-secondary"
          >
            <span>LinkedIn Profile</span>
          </a>
        </RevealItem>

      </div>
    </section>
  );
}
