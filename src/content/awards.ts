import type { Award, SkillGroup } from "@/lib/types";

export const awards: Award[] = [
  { id: "kki-gc", title: "Grand Champion", issuer: "Indonesian Ship Contest (KKI)", year: "2026", highlight: true },
  { id: "kki-asv", title: "First Place, ASV Category", issuer: "Indonesian Ship Contest (KKI)", year: "2026", highlight: true },
  { id: "un-ai", title: "Top 5, Global AI Hackathon on Digital Trade Regulations", issuer: "United Nations", year: "2026", highlight: true },
  { id: "dentine", title: "First Place, International Essay Competition", issuer: "Dentine", year: "2025" },
  { id: "greenwich", title: "Gold Medal, Computer Engineering", issuer: "Greenwich Olympiad", year: "2025" },
  { id: "ispo", title: "Silver Medal", issuer: "Indonesia Science Project Olympiad", year: "2025" },
  { id: "psie", title: "Silver Medal", issuer: "Progresif Science Innovation and Exhibition", year: "2025" },
  { id: "dinamika", title: "First Place, Web Design Competition", issuer: "Universitas Dinamika", year: "2024" },
  { id: "tech-essay", title: "First Place, Technology Essay Competition", issuer: "National", year: "2024" },
  { id: "iisro", title: "First Place, Senior Amphibious Solar Vehicle", issuer: "IISRO · Indonesian Delegate", year: "2022" },
];

export const certifications: string[] = [
  "AI Advanced Programming · Dicoding",
  "Advanced Full Stack Web Development · GDG on Campus",
  "Advanced Cyber Security · GDG on Campus",
];

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "Golang", "C++", "PHP", "SQL"] },
  { label: "AI and Data", items: ["Computer Vision", "YOLOv8", "OpenCV", "PyTorch", "TensorFlow", "NLP", "LLM", "EfficientNet"] },
  { label: "Robotics and IoT", items: ["ROS 2", "Gazebo (VRX)", "Sensor Fusion", "LiDAR", "ESP32", "MQTT", "SNMP", "Modbus", "BACnet"] },
  { label: "Web", items: ["React", "Next.js", "Nuxt", "Laravel", "NestJS", "Node.js", "Tailwind CSS", "Payload CMS", "REST API"] },
  { label: "Tools", items: ["PostgreSQL", "Supabase", "Git", "GitHub", "Linux", "Vercel"] },
];
