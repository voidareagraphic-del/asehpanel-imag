"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimateIn, StaggerChildren, staggerItem } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar } from "@/components/ui/BrandBar";
import { AsteriskMark } from "@/components/ui/AsteriskMark";
import { MapPin } from "lucide-react";
import { BRAND_COLORS, type BrandColor } from "@/lib/utils";

const PROJECTS = [
  { title:"Mega Logistics Cold Hub",    location:"UAE — Dubai Industrial City", category:"Cold Storage",  accent:"blue"   as BrandColor, system:"ASP-CS + ASP-RO", year:"2024", area:"42,000 m²" },
  { title:"Pharmaceutical Cold Chain",  location:"Germany — Munich",            category:"Clean Room",    accent:"purple" as BrandColor, system:"ASP-CR + ASP-CS", year:"2023", area:"8,200 m²"  },
  { title:"Food Processing Plant",      location:"Poland — Warsaw",             category:"Industrial",    accent:"green"  as BrandColor, system:"ASP-WA + ASP-RO", year:"2024", area:"18,600 m²" },
  { title:"Smart Warehouse Campus",     location:"Kazakhstan — Almaty",         category:"Logistics",     accent:"ice"    as BrandColor, system:"ASP-SF Facade",   year:"2023", area:"11,400 m²" },
  { title:"Airport Cargo Terminal",     location:"Turkey — Istanbul",           category:"Infrastructure",accent:"green"  as BrandColor, system:"ASP-RO + ASP-WA", year:"2024", area:"26,000 m²" },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-[#0C0C0C]">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimateIn className="mb-16">
          <SectionLabel text="Industrial Projects" accent="blue" className="mb-5" />
          <BrandBar width="120px" height={3} className="mb-6" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-display-xl font-black text-white leading-tight">Built to last.<br /><span className="text-white/30">Engineered to perform.</span></h2>
            <p className="text-base text-[#8A9AAF] max-w-sm leading-relaxed lg:text-right">From -40°C cold hubs to pharmaceutical clean rooms.</p>
          </div>
        </AnimateIn>

        {/* Hero project image */}
        <AnimateIn delay={0.05} className="mb-6 rounded-2xl overflow-hidden">
          <Image src="/images/hero-manufacturing.png" alt="ASEH Panel industrial project" width={1440} height={480} className="w-full object-cover rounded-2xl" quality={85} />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
          {PROJECTS.map((p) => {
            const color = BRAND_COLORS[p.accent];
            return (
              <motion.div key={p.title} variants={staggerItem}
                className="rounded-2xl bg-[#1E1E1E] border border-white/[0.05] p-6 flex flex-col gap-4 hover:border-white/10 transition-colors duration-300 group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider" style={{ background:`${color}1A`, color, border:`1px solid ${color}30` }}>
                    <AsteriskMark size={9} />{p.category}
                  </div>
                </div>
                <div style={{ height:1, background:`linear-gradient(90deg, ${color}60, transparent)` }} />
                <h3 className="font-bold text-white text-base leading-tight">{p.title}</h3>
                <div className="flex items-center gap-1.5">
                  <MapPin size={11} color={color} />
                  <span className="text-xs text-[#8A9AAF]">{p.location}</span>
                </div>
                <div className="flex gap-4 mt-auto pt-3 border-t border-white/[0.04]">
                  {[["System", p.system], ["Area", p.area], ["Year", p.year]].map(([l, v]) => (
                    <div key={l}>
                      <div className="font-mono text-[0.55rem] uppercase tracking-widest text-[#6A7A8A] mb-0.5">{l}</div>
                      <div className="font-mono text-xs font-semibold text-[#C8D8E8]">{v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
