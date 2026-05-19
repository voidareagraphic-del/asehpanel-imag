"use client";
import { motion } from "framer-motion";
import { AnimateIn, StaggerChildren, staggerItem } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar } from "@/components/ui/BrandBar";
import { AsteriskMark } from "@/components/ui/AsteriskMark";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { BRAND_COLORS, type BrandColor } from "@/lib/utils";

const ARTICLES = [
  { category:"Engineering", accent:"purple" as BrandColor, title:"PIR vs PUR: Thermal Performance Under Extreme Cold", excerpt:"A comprehensive analysis of High Index PIR insulation versus standard PUR foam in sub-zero applications.", date:"March 2026", readTime:"8 min", slug:"pir-vs-pur" },
  { category:"Manufacturing", accent:"green" as BrandColor, title:"How Modern Sandwich Panels Are Made", excerpt:"Inside the continuous production line — from raw steel coil and PIR foam injection to CNC cutting.", date:"April 2026", readTime:"6 min", slug:"how-made" },
  { category:"Technology", accent:"blue" as BrandColor, title:"Smart Cold Storage: IoT Integration Guide", excerpt:"How to integrate temperature monitoring and energy management into ASP-CS cold storage systems.", date:"May 2026", readTime:"10 min", slug:"iot-guide" },
];

export function Blog() {
  return (
    <section id="insights" className="relative py-32 bg-[#0D0D0D]">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimateIn className="mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <SectionLabel text="Insights" accent="ice" className="mb-5" />
              <BrandBar width="120px" height={3} className="mb-6" />
              <h2 className="text-display-xl font-black text-white leading-tight">Knowledge built<br /><span className="text-white/30">into every panel.</span></h2>
            </div>
            <a href="/insights" className="flex items-center gap-2 text-sm font-semibold text-[#8A9AAF] hover:text-white transition-colors">All articles <ArrowRight size={14} /></a>
          </div>
        </AnimateIn>
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-5" stagger={0.1}>
          {ARTICLES.map((a) => {
            const color = BRAND_COLORS[a.accent];
            return (
              <motion.article key={a.slug} variants={staggerItem} className="group flex flex-col rounded-2xl bg-[#1E1E1E] border border-white/[0.05] overflow-hidden hover:border-white/10 transition-all duration-300 cursor-pointer">
                <div className="relative h-44 overflow-hidden flex items-center justify-center" style={{ background:`linear-gradient(135deg, #141414 0%, #1C1C1C 100%)`, borderBottom:`3px solid ${color}` }}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="absolute rounded-full border" style={{ width:40+i*25, height:40+i*25, borderColor:`${color}${Math.max(5, 20-i*3).toString(16).padStart(2,"0")}`, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }} />
                  ))}
                  <AsteriskMark size={32} />
                </div>
                <div className="flex flex-col flex-1 p-6 gap-4">
                  <div className="flex items-center gap-2">
                    <AsteriskMark size={10} />
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest" style={{ color }}>{a.category}</span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">{a.title}</h3>
                  <p className="text-sm text-[#8A9AAF] leading-relaxed flex-1">{a.excerpt}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.05]">
                    <div className="flex items-center gap-3 text-[0.65rem] text-[#6A7A8A] font-mono">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {a.date}</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {a.readTime}</span>
                    </div>
                    <a href={`/insights/${a.slug}`} className="flex items-center gap-1 text-xs font-semibold" style={{ color }}>Read more <ArrowRight size={12} /></a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
