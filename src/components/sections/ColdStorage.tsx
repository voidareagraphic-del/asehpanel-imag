"use client";
import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar } from "@/components/ui/BrandBar";
import { Button } from "@/components/ui/Button";
import { EngBadgeRow } from "@/components/ui/EngBadge";

const SPECS = [
  { label:"Temperature Range",  value:"-40°C to +15°C"  },
  { label:"Core Material",      value:"High Index PIR / PUR" },
  { label:"Tongue & Groove",    value:"4-layer edge protection" },
  { label:"Thermal λD",         value:"0.022 W/m·K" },
  { label:"Width",              value:"1000mm effective" },
  { label:"Thickness",          value:"60–200mm" },
  { label:"Density",            value:"40 ± 2 kg/m³" },
  { label:"HACCP",              value:"Compliant" },
];

export function ColdStorage() {
  return (
    <section id="cold-storage" className="relative py-32 bg-[#0A0C10] overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <AnimateIn>
              <SectionLabel text="Cold Storage Systems" accent="ice" className="mb-5" />
              <BrandBar width="120px" height={3} className="mb-6" />
              <h2 className="text-display-xl font-black text-white leading-tight mb-6">
                Built for -40°C.<br /><span className="text-white/30">Engineered for permanence.</span>
              </h2>
              <div className="inline-flex items-baseline gap-2 mb-8 px-5 py-3 rounded-xl" style={{ background:"rgba(168,204,224,0.06)", border:"1px solid rgba(168,204,224,0.15)" }}>
                <span className="font-mono font-black text-4xl" style={{ color:"#A8CCE0" }}>-40°C</span>
                <span className="text-[#8A9AAF] font-mono text-sm">to</span>
                <span className="font-mono font-black text-2xl" style={{ color:"#A8CCE0" }}>+15°C</span>
              </div>
              <p className="text-base text-[#8A9AAF] leading-relaxed mb-8 max-w-lg">
                ASP-CS Cold Storage panels use a precision tongue-and-groove joint system with 4-layer edge metal protection — the most advanced cold room joint system.
              </p>
              <div className="rounded-2xl overflow-hidden mb-8">
                <Image src="/images/hero-ultrawide.png" alt="Cold storage facility" width={700} height={300} className="w-full object-cover rounded-2xl" quality={85} />
              </div>
              <Button variant="gradient-border" size="md" href="#contact">Cold Storage Solutions</Button>
            </AnimateIn>
          </div>
          <AnimateIn delay={0.15} direction="left">
            <div className="rounded-2xl overflow-hidden" style={{ background:"rgba(14,16,22,0.9)", border:"1px solid rgba(168,204,224,0.12)" }}>
              <div className="px-6 py-4 flex items-center gap-3" style={{ background:"rgba(168,204,224,0.04)", borderBottom:"1px solid rgba(168,204,224,0.08)" }}>
                <div className="w-2 h-2 rounded-full" style={{ background:"#A8CCE0" }} />
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#8A9AAF]">ASP-CS Technical Specifications</span>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {SPECS.map((spec, i) => (
                  <div key={spec.label} className="flex items-center justify-between px-6 py-4">
                    <span className="font-mono text-xs text-[#6A7A8A] uppercase tracking-wider">{spec.label}</span>
                    <span className="font-mono text-sm font-bold" style={{ color: i === 0 ? "#A8CCE0" : "#C8D8E8" }}>{spec.value}</span>
                  </div>
                ))}
              </div>
              <div className="px-6 py-5" style={{ borderTop:"1px solid rgba(168,204,224,0.08)" }}>
                <EngBadgeRow badges={["HACCP", "ISO 22000", "EN 13501-1", "Zero thermal bridging"]} />
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
