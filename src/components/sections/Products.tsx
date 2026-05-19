"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimateIn, StaggerChildren, staggerItem } from "@/components/ui/AnimateIn";
import { BrandBar } from "@/components/ui/BrandBar";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AsteriskMark } from "@/components/ui/AsteriskMark";
import { ArrowRight } from "lucide-react";
import { BRAND_COLORS, type BrandColor } from "@/lib/utils";

const PRODUCTS = [
  { code:"ASP-RO", name:"Roof Panels",   subtitle:"5-rib & 3-rib profiles",        accent:"green"  as BrandColor, thickness:"30–200mm", spec:"λD 0.022 W/m·K", fire:"BS1D0" },
  { code:"ASP-WA", name:"Wall Panels",   subtitle:"Standard cladding",              accent:"blue"   as BrandColor, thickness:"40–150mm", spec:"Uc from 0.15",    fire:"BS1D0" },
  { code:"ASP-SF", name:"Secret Fix",    subtitle:"Concealed fastener system",      accent:"purple" as BrandColor, thickness:"40–200mm", spec:"Seamless surface", fire:"BS1D0" },
  { code:"ASP-CS", name:"Cold Storage",  subtitle:"Tongue & groove panels",         accent:"ice"    as BrandColor, thickness:"60–200mm", spec:"-40°C to +15°C",   fire:"HACCP" },
  { code:"ASP-CR", name:"Clean Room",    subtitle:"Antibacterial seamless system",  accent:"ice"    as BrandColor, thickness:"50–150mm", spec:"ISO Class 5–8",    fire:"HACCP" },
];

export function Products() {
  return (
    <section id="products" className="relative py-32 bg-[#0C0C0C]">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimateIn className="mb-16">
          <SectionLabel text="Product Range" accent="green" className="mb-5" />
          <BrandBar width="120px" height={3} className="mb-6" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-display-xl font-black text-white leading-tight">Five systems.<br /><span className="text-white/30">One standard.</span></h2>
            <p className="text-base text-[#8A9AAF] max-w-md leading-relaxed lg:text-right">PIR-cored. Precision-made. Export-ready.</p>
          </div>
        </AnimateIn>

        {/* Products image */}
        <AnimateIn delay={0.1} className="mb-10 rounded-2xl overflow-hidden">
          <Image src="/images/section-products.png" alt="ASEH Panel product range" width={1440} height={560} className="w-full object-cover rounded-2xl" quality={90} />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4" stagger={0.07}>
          {PRODUCTS.map((p) => {
            const color = BRAND_COLORS[p.accent];
            return (
              <motion.div key={p.code} variants={staggerItem}
                className="rounded-2xl bg-[#1E1E1E] border border-white/[0.05] p-5 flex flex-col gap-3 hover:border-white/10 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="h-[3px] w-full rounded" style={{ background: color }} />
                <div className="flex items-center gap-2">
                  <AsteriskMark size={11} />
                  <span className="font-mono text-[0.62rem] uppercase tracking-widest font-bold" style={{ color }}>{p.code}</span>
                </div>
                <h3 className="text-base font-bold text-white">{p.name}</h3>
                <p className="text-xs text-[#6A7A8A]">{p.subtitle}</p>
                <div className="mt-auto pt-3 border-t border-white/[0.04] flex flex-col gap-1">
                  <div className="font-mono text-[0.62rem] text-[#C8D8E8]">{p.thickness}</div>
                  <div className="font-mono text-[0.62rem] text-[#8A9AAF]">{p.spec}</div>
                  <div className="font-mono text-[0.62rem]" style={{ color }}>{p.fire}</div>
                </div>
                <a href="#contact" className="flex items-center gap-1 text-xs font-semibold" style={{ color }}>
                  View Specs <ArrowRight size={11} />
                </a>
              </motion.div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
