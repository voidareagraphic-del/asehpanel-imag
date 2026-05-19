"use client";
// src/components/sections/Manufacturing.tsx — with real factory image
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimateIn, StaggerChildren, staggerItem } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar } from "@/components/ui/BrandBar";
import { Button } from "@/components/ui/Button";
import { Zap, Eye, Factory, Award } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const TECH_FEATURES = [
  { icon: Factory, title: "Continuous Production",  detail: "Two fully-automated continuous production lines.", color: "#7AB648" },
  { icon: Eye,     title: "Smart Quality Control",  detail: "Highest number of automated inspection stations in the region.", color: "#2D4FA3" },
  { icon: Zap,     title: "CNC Precision Forming",  detail: "CNC bending 0°–155° with ±1° accuracy.", color: "#8B5EA4" },
  { icon: Award,   title: "ISO 9001:2014",           detail: "Covers raw material input, in-process monitoring, and final audit.", color: "#A8CCE0" },
];

export function Manufacturing() {
  const capacityRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!capacityRef.current || !sectionRef.current) return;
    gsap.fromTo(
      capacityRef.current,
      { textContent: "0" },
      {
        textContent: 12,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        scrollTrigger: { trigger: sectionRef.current, start: "top 50%" },
        onUpdate() {
          if (capacityRef.current)
            capacityRef.current.textContent = `${Math.round(Number(capacityRef.current.textContent))}M`;
        },
      }
    );
  }, []);

  return (
    <section id="technology" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Full background: factory image */}
      <div className="absolute inset-0">
        <Image
          src="/images/section-factory.png"
          alt="ASEH Panel manufacturing facility"
          fill
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D0D0D]/88" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <AnimateIn className="mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <SectionLabel text="Manufacturing Technology" accent="green" className="mb-5" />
              <BrandBar width="120px" height={3} className="mb-6" />
              <h2 className="text-display-xl font-black text-white leading-tight">
                Two lines.<br /><span className="text-white/30">Zero compromise.</span>
              </h2>
            </div>
            <div className="lg:text-right flex flex-col gap-1">
              <div className="font-mono text-[0.6rem] uppercase tracking-widest text-muted">Annual capacity</div>
              <div className="font-black leading-none" style={{ fontSize: "clamp(3rem,7vw,6rem)", color: "#7AB648" }}>
                <span ref={capacityRef}>12M</span>
                <span className="text-3xl font-mono text-steel ml-2">m²</span>
              </div>
              <div className="text-steel text-sm">One of Asia&apos;s largest producers</div>
            </div>
          </div>
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" stagger={0.1}>
          {TECH_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div key={feat.title} variants={staggerItem}
                className="rounded-2xl bg-panel/90 border border-white/[0.05] p-7 flex flex-col gap-4 hover:border-white/10 transition-colors duration-300 group backdrop-blur-sm"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${feat.color}18`, border: `1px solid ${feat.color}30` }}
                >
                  <Icon size={18} color={feat.color} />
                </div>
                <div className="w-8 h-0.5 rounded transition-all duration-300 group-hover:w-16" style={{ background: feat.color }} />
                <h3 className="text-base font-bold text-white">{feat.title}</h3>
                <p className="text-sm text-steel leading-relaxed">{feat.detail}</p>
              </motion.div>
            );
          })}
        </StaggerChildren>

        <AnimateIn delay={0.2} className="flex flex-wrap gap-4">
          <Button variant="solid-green" size="md" href="#contact">Production Specifications</Button>
          <Button variant="ghost" size="md" href="#contact">Quality Certifications</Button>
        </AnimateIn>
      </div>
    </section>
  );
}

