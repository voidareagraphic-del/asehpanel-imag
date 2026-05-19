"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandBar, BrandBarFull } from "@/components/ui/BrandBar";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { BRAND_COLORS } from "@/lib/utils";

const PROJECT_TYPES = ["Cold Storage Warehouse","Clean Room / Pharmaceutical","Industrial Roof & Wall","Secret Fix Facade","Mixed-Use Development","Export / Distribution","Other"];
const CONTACT_ITEMS = [
  { icon: Phone, label:"Sales & Inquiry", value:"+98 21 XXXX XXXX",          color: BRAND_COLORS.green  },
  { icon: Mail,  label:"Engineering",     value:"projects@asehpanel.com",    color: BRAND_COLORS.blue   },
  { icon: MapPin,label:"Headquarters",    value:"Tehran, Islamic Republic of Iran", color: BRAND_COLORS.purple },
];

export function Contact() {
  const [formData, setFormData] = useState({ name:"", company:"", type:"", message:"", email:"" });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); };
  const inputClass = "w-full bg-transparent border-b border-white/[0.12] focus:border-[#2D4FA3] text-white text-sm py-3 outline-none transition-colors duration-300 placeholder:text-[#6A7A8A] font-light";

  return (
    <section id="contact" className="relative py-32 bg-[#0A0A0A]">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <AnimateIn>
            <SectionLabel text="Contact" accent="blue" className="mb-5" />
            <BrandBar width="120px" height={3} className="mb-8" />
            <h2 className="text-display-xl font-black text-white leading-tight mb-6">Start your<br /><span className="text-white/30">project.</span></h2>
            <p className="text-base text-[#8A9AAF] leading-relaxed mb-10 max-w-md">Our engineering team is available to evaluate your project requirements and provide full technical support.</p>
            <div className="flex flex-col gap-6 mb-10">
              {CONTACT_ITEMS.map((item) => { const Icon = item.icon; return (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:`${item.color}14`, border:`1px solid ${item.color}28` }}>
                    <Icon size={15} color={item.color} />
                  </div>
                  <div>
                    <div className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] mb-0.5">{item.label}</div>
                    <div className="text-sm font-medium text-[#C8D8E8]">{item.value}</div>
                  </div>
                </div>
              ); })}
            </div>
            <div className="rounded-2xl overflow-hidden">
              <Image src="/images/section-contact.png" alt="Contact ASEH Panel" width={600} height={280} className="w-full object-cover rounded-2xl" quality={80} />
            </div>
          </AnimateIn>

          <AnimateIn delay={0.15} direction="left">
            <div className="rounded-2xl overflow-hidden" style={{ background:"rgba(20,20,20,0.8)", backdropFilter:"blur(16px)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <BrandBarFull height={3} />
              <div className="p-8 lg:p-10">
                <h3 className="text-lg font-bold text-white mb-8">Request a Quote</h3>
                {sent ? (
                  <motion.div className="flex flex-col items-center gap-4 py-12 text-center" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background:"rgba(45,79,163,0.2)", border:"1px solid #2D4FA3" }}><Send size={20} color="#2D4FA3" /></div>
                    <div><div className="font-bold text-white mb-1">Message sent</div><div className="text-sm text-[#8A9AAF]">Our team will respond within 24 hours.</div></div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div><label className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] block mb-2">Full Name</label><input type="text" className={inputClass} placeholder="Your name" value={formData.name} onChange={(e) => setFormData(p => ({ ...p, name:e.target.value }))} required /></div>
                      <div><label className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] block mb-2">Company</label><input type="text" className={inputClass} placeholder="Organization" value={formData.company} onChange={(e) => setFormData(p => ({ ...p, company:e.target.value }))} /></div>
                    </div>
                    <div><label className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] block mb-2">Email</label><input type="email" className={inputClass} placeholder="you@company.com" value={formData.email} onChange={(e) => setFormData(p => ({ ...p, email:e.target.value }))} required /></div>
                    <div><label className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] block mb-2">Project Type</label><select className={`${inputClass} bg-[#1A1A1A]/60 rounded-t-lg`} value={formData.type} onChange={(e) => setFormData(p => ({ ...p, type:e.target.value }))}><option value="">Select project type...</option>{PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                    <div><label className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A] block mb-2">Project Details</label><textarea className={`${inputClass} resize-none`} rows={4} placeholder="Describe your project requirements..." value={formData.message} onChange={(e) => setFormData(p => ({ ...p, message:e.target.value }))} required /></div>
                    <Button variant="gradient-border" size="lg" type="submit" className="w-full justify-center"><Send size={15} /> Request Quote</Button>
                  </form>
                )}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
