"use client";
// src/components/sections/FireShield.tsx — with real background image
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar } from "@/components/ui/BrandBar";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, Flame, Droplets, Wind, CheckCircle } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const FIRE_PROPERTIES = [
  { icon: Flame,       label: "Does not melt",            detail: "Maintains structural integrity under extreme heat" },
  { icon: Droplets,    label: "Does not drip",            detail: "Zero burning droplet formation — BS1D0 classified" },
  { icon: ShieldCheck, label: "Self-extinguishing",       detail: "Immediately extinguishes when ignition source removed" },
  { icon: Wind,        label: "Minimal smoke production", detail: "Smoke density within EN 13501-1 permitted limits" },
];

const CERTIFICATIONS = [
  { code: "EN 13501-1", scope: "Fire classification — non-load-bearing walls" },
  { code: "EN 13501-2", scope: "Fire resistance — non-load-bearing elements" },
  { code: "ASTM E84",   scope: "Surface burning characteristics" },
  { code: "NFPA 285",   scope: "Fire propagation — exterior non-load-bearing walls" },
  { code: "BS1D0",      scope: "British Standard fire performance classification" },
];

export function FireShield() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="fire-shield" ref={sectionRef} className="relative py-32 bg-[#0A0A0A] overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Real fire/construction image — right side */}
      <div className="absolute top-0 right-0 bottom-0 w-[50%] hidden lg:block">
        <Image
          src="/images/hero-fire-shield.png"
          alt="Fire Shield PIR technology"
          fill
          quality={85}
          className="object-cover object-left"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <AnimateIn delay={0}>
              <SectionLabel text="Fire Shield Technology" accent="purple" className="mb-5" />
              <BrandBar width="120px" height={3} className="mb-8" />
              <h2 className="text-display-xl font-black text-white leading-tight mb-6">
                The panel that<br />
                <span className="text-white/30">refuses to burn.</span>
              </h2>
              <p className="text-base text-steel leading-relaxed mb-8 max-w-lg">
                High Index PIR forms a dense carbonized char layer when exposed to extreme heat —
                a structural barrier that stops flame propagation. Self-extinguishes the moment
                the ignition source is removed.
              </p>

              {/* Char layer visual */}
              <div className="mb-8 p-4 rounded-xl bg-surface/50 border border-white/[0.05]">
                <div className="font-mono text-[0.6rem] uppercase tracking-widest text-muted mb-3">Char layer formation</div>
                <div className="flex gap-1 h-8 rounded-lg overflow-hidden">
                  <div className="w-[12%] rounded-l bg-[#2A2A2A]" />
                  <div className="w-[8%] bg-[#1A1009]" />
                  <div className="w-[60%] bg-gradient-to-r from-[#C47820] to-[#E89030]" />
                  <div className="w-[8%] bg-[#1A1009]" />
                  <div className="w-[12%] rounded-r bg-[#2A2A2A]" />
                </div>
                <div className="flex justify-between mt-2 font-mono text-[0.55rem] text-muted">
                  <span>Steel</span>
                  <span style={{ color: "#8B5EA4" }}>Char</span>
                  <span style={{ color: "#E89030" }}>PIR core — intact</span>
                  <span style={{ color: "#8B5EA4" }}>Char</span>
                  <span>Steel</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {FIRE_PROPERTIES.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.label} className="flex gap-3 p-4 rounded-xl bg-surface/40 border border-white/[0.05] hover:border-[#8B5EA4]/30 transition-colors duration-300">
                      <Icon size={16} color="#8B5EA4" className="mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-white mb-0.5">{p.label}</div>
                        <div className="text-[0.72rem] text-muted leading-relaxed">{p.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button variant="solid-purple" size="md" href="#contact">Fire Performance Data</Button>
                <Button variant="ghost" size="md" href="#contact">Technical Datasheet</Button>
              </div>
            </AnimateIn>
          </div>

          <div className="flex flex-col gap-5">
            <AnimateIn delay={0.15} direction="left">
              <div className="rounded-2xl bg-panel border border-white/[0.05] p-7">
                <div className="flex items-center gap-2 mb-6">
                  <ShieldCheck size={18} color="#8B5EA4" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Certification Standards</h3>
                </div>
                <div className="flex flex-col gap-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.code} className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.04] last:border-0">
                      <div className="flex items-center gap-3">
                        <CheckCircle size={13} color="#8B5EA4" className="flex-shrink-0" />
                        <span className="font-mono text-sm font-bold text-white">{cert.code}</span>
                      </div>
                      <span className="text-xs text-steel text-right leading-tight max-w-[55%]">{cert.scope}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}

