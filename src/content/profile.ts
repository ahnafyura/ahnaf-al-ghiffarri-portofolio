import type { SocialLink } from "@/lib/types";

export const SITE_URL = "https://ahnaf-al-ghiffarri-portofolio-lz98.vercel.app";

export const profile = {
  name: "Ahnaf Al Ghiffarri Ahtasyafi",
  shortName: "Ahnaf",
  headline: "AI Engineer · Robotics Programmer · Full Stack Web Developer",
  location: "Malang, East Java, Indonesia",
  email: "ahnafalghiffarriahtasyafi@gmail.com",
  cvPath: "/document/Ahnaf_Al_Ghiffarri_Ahtasyafi_CV_2026.pdf",
  summary:
    "Computer Engineering undergraduate at Institut Teknologi Sepuluh Nopember (ITS) specialising in Artificial Intelligence, autonomous robotics and full stack web development. I build Computer Vision perception systems for autonomous surface vessels, real-time monitoring dashboards and public-sector web applications.",
  stats: [
    { label: "Grand Champion", value: "KKI 2026" },
    { label: "UN AI Hackathon", value: "Top 5" },
    { label: "Shipped projects", value: "20+" },
  ],
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/ahnafyura" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahnafahtasyafi/" },
  { label: "Email", href: `mailto:${profile.email}` },
];
