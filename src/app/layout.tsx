import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ScrollFX } from "@/components/ScrollFX";
import { profile, SITE_URL } from "@/content/profile";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const title = `${profile.name} | AI Engineer, Robotics and Full Stack Developer`;
const description =
  "Portfolio of Ahnaf Al Ghiffarri Ahtasyafi: Computer Vision for autonomous vessels, real-time monitoring dashboards and public-sector web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE_URL, siteName: profile.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#e9f1ff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Engineer, Robotics Programmer and Full Stack Web Developer",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Malang", addressCountry: "ID" },
  alumniOf: "Institut Teknologi Sepuluh Nopember",
  sameAs: ["https://github.com/ahnafyura", "https://www.linkedin.com/in/ahnafahtasyafi/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <body>
        {children}
        <ScrollFX />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
