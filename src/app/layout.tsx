import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", weight: ["300","400","500","600","700","800","900"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400","500"] });

export const metadata: Metadata = {
  title: "ASEH Panel | Engineering Cold. Building the Future.",
  description: "One of Asia's largest sandwich panel manufacturers. High Index PIR technology, Fire Shield engineering, 12 million m² annual production capacity.",
  keywords: ["sandwich panel","PIR insulation","cold storage panels","clean room panels","fire resistant panels","aseh panel"],
  metadataBase: new URL("https://asehpanel.vercel.app"),
  openGraph: {
    type: "website",
    title: "ASEH Panel | Engineering Cold. Building the Future.",
    description: "One of Asia's largest sandwich panel manufacturers.",
    images: [{ url: "/images/hero-corridor.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-[#080808] text-white antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}

