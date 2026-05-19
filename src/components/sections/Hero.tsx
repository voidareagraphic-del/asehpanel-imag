"use client";
// src/components/sections/Hero.tsx — with real background image
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { BrandBar } from "@/components/ui/BrandBar";
import { EngBadgeRow } from "@/components/ui/EngBadge";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EASING } from "@/lib/utils";

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      gsap.set(bgRef.current, { y: window.scrollY * 0.25 });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const item = {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-void flex items-center">

      {/* Real background image with parallax */}
      <div ref={bgRef} className="absolute inset-[-10%] will-change-transform">
        <Image
          src="/images/hero-corridor.png"
          alt="ASEH Panel cold storage facility"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Dark overlays for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-void/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-void/30" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-20">
        <motion.div className="max-w-3xl" variants={container} initial="hidden" animate="visible">

          <motion.div variants={item} className="flex items-center gap-3 mb-8">
            <BrandBar width="140px" height={3} />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-steel">
              High Index PIR Technology
            </span>
          </motion.div>

          <motion.h1 variants={item} className="font-black leading-[0.93] tracking-tight mb-8">
            <span className="block text-display-2xl text-white">Engineering cold.</span>
            <span className="block text-display-2xl text-white">Building</span>
            <span className="block text-display-2xl text-white/30">the future.</span>
          </motion.h1>

          <motion.div variants={item}>
            <div className="mb-6" style={{ width: 200, height: 1, background: "linear-gradient(90deg, #A8CCE0, transparent)" }} />
          </motion.div>

          <motion.p variants={item} className="text-base text-steel leading-relaxed mb-3 max-w-xl">
            High Index PIR technology. 12 million m² annual capacity.
          </motion.p>
          <motion.p variants={item} className="text-sm text-muted mb-10 max-w-xl">
            Continuous Production Lines · Fully-automated smart manufacturing · Export-ready
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 mb-12">
            <Button variant="gradient-border" size="lg" href="#products">
              Explore Products <ArrowRight size={16} />
            </Button>
            <Button variant="ghost" size="lg" href="#technology">
              Our Technology
            </Button>
          </motion.div>

          <motion.div variants={item}>
            <EngBadgeRow badges={["ISO 9001:2014", "BS1D0", "EN 13501-1", "λD = 0.022 W/m·K"]} />
          </motion.div>
        </motion.div>
      </div>

      {/* λD floating tag */}
      <motion.div
        className="absolute bottom-10 right-8 lg:right-16 glass rounded-xl px-4 py-3 hidden md:flex flex-col gap-1"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.7, ease: "easeOut" }}
      >
        <span className="font-mono text-[0.65rem] text-muted uppercase tracking-widest">Thermal</span>
        <span className="font-mono text-sm font-bold text-frost">λD = 0.022 W/m·K</span>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#products"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-steel transition-colors"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-[0.6rem] uppercase tracking-[0.25em] font-semibold">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}

