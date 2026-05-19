"use client";
import Image from "next/image";
import { BrandBarFull } from "@/components/ui/BrandBar";
import { EngBadgeRow } from "@/components/ui/EngBadge";
import { BRAND_COLORS } from "@/lib/utils";

const FOOTER_LINKS = {
  Products:   [["ASP-RO Roof Panels","#products"],["ASP-WA Wall Panels","#products"],["ASP-SF Secret Fix","#products"],["ASP-CS Cold Storage","#cold-storage"],["ASP-CR Clean Room","#products"]],
  Technology: [["High Index PIR","#fire-shield"],["Fire Shield","#fire-shield"],["Continuous Production","#technology"],["Quality Systems","#technology"],["R&D Laboratory","#technology"]],
  Company:    [["About","#about"],["Projects","#projects"],["Insights","#insights"],["Careers","#careers"],["Contact","#contact"]],
} as const;

const ACCENT: Record<string, string> = { Products: BRAND_COLORS.green, Technology: BRAND_COLORS.blue, Company: BRAND_COLORS.purple };

export function Footer() {
  return (
    <footer className="relative bg-[#080808]">
      <BrandBarFull height={4} />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="flex flex-col gap-6">
            <Image src="/images/logo.png" alt="aseh panel" width={130} height={78} className="object-contain" />
            <p className="text-sm text-[#6A7A8A] leading-relaxed max-w-[220px]">Engineering cold. Building the future.</p>
            <div className="flex flex-col gap-3">
              {["ISO 9001:2014", "BS1D0", "EN 13501"].map((cert) => (
                <div key={cert} className="inline-flex items-center gap-2 border border-white/[0.08] rounded-lg px-3 py-1.5 w-fit">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7AB648]" />
                  <span className="font-mono text-[0.6rem] uppercase tracking-widest text-[#6A7A8A]">{cert}</span>
                </div>
              ))}
            </div>
          </div>
          {(Object.entries(FOOTER_LINKS) as [string, readonly [string, string][]][]).map(([section, links]) => (
            <div key={section}>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">{section}</span>
                <div className="h-px flex-1 ml-1" style={{ background: `${ACCENT[section]}50` }} />
              </div>
              <ul className="flex flex-col gap-3">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-[#6A7A8A] hover:text-[#8A9AAF] transition-colors duration-200 flex items-center gap-2 group">
                      <span className="w-0 h-px transition-all duration-200 group-hover:w-3" style={{ background: ACCENT[section] }} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-xs text-[#4A5A6A] font-mono">© 2026 Aseh Tejarat Asia. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            {["Privacy Policy", "Terms", "Engineering Standards"].map(t => (
              <a key={t} href="#" className="text-xs text-[#4A5A6A] hover:text-[#8A9AAF] transition-colors font-mono">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

