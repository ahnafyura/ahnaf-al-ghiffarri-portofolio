import type { Project } from "@/lib/types";

/**
 * Order matters: featured first. Projects without `href` are private or
 * client work and are shown without a link.
 */
export const projects: Project[] = [
  {
    id: "nsrf",
    image: "/projects/nsrf.webp",
    title: "NS-RF Regulatory Framework",
    org: "UN Global AI Hackathon 2026",
    description:
      "Forensic audit dashboard for digital trade regulations (UNESCAP RDTII) with a pipeline that extracts and scores legal provisions by country and pillar.",
    stack: ["React", "Python API", "Supabase", "LLM", "Recharts"],
    category: "ai",
    href: "https://whatsgoingonhere.vercel.app",
    featured: true,
    badge: "Top 5",
  },
  {
    id: "barunastra-web",
    image: "/projects/barunastra-web.webp",
    title: "Barunastra ITS Website 2.0",
    org: "ITS Autonomous Vessel Team",
    description:
      "CMS-driven team website with an interactive SVG world map, a sponsor gallery and a dedicated RobotX page for the 2026 season.",
    stack: ["Next.js", "Payload CMS", "PostgreSQL", "S3", "d3-geo", "Motion"],
    category: "web",
    href: "https://barunastra-its.com",
    featured: true,
  },
  {
    id: "mage12",
    image: "/projects/mage12.webp",
    title: "MAGE 12 Official Website",
    org: "Department of Computer Engineering ITS",
    description:
      "Competition and workshop portal covering participant registration, authentication, event pages and selection result announcements.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React Query", "Zod"],
    category: "web",
    href: "https://mage-its.id",
  },
  {
    id: "neonatalvision",
    image: "/projects/neonatalvision.webp",
    title: "NeonatalVision",
    org: "Neonatal jaundice screening",
    description:
      "Contactless jaundice screening and triage dashboard built on an EfficientNet-B7 model.",
    stack: ["EfficientNet-B7", "PyTorch", "React"],
    category: "ai",
    href: "https://neonatalvision-dashboard.vercel.app",
  },
  {
    id: "sadayana",
    title: "Sadayana",
    org: "Ministry of Public Works",
    description:
      "Platform for proposing and monitoring strategic infrastructure programmes, with duplicate proposal detection, programme stock promotion and new user roles.",
    stack: ["Laravel 11", "PHP 8", "SSO"],
    category: "web",
    href: "https://sadayana.djps.pu.go.id",
  },
  {
    id: "lautan",
    image: "/projects/lautan.webp",
    title: "LAUTAN",
    org: "Ministry of Marine Affairs and Fisheries",
    description:
      "Aid disbursement monitoring portal with instalment management per package type and physical and financial progress summaries.",
    stack: ["Laravel", "Blade", "AdminLTE", "Pest"],
    category: "web",
    href: "https://lautan.imhub.id",
  },
  {
    id: "lspv2",
    title: "LSP PUPR v2",
    org: "Ministry of Public Works",
    description:
      "Construction competency assessment system with BNSP V2 scheme and unit synchronisation, certificate status tracking and assessor assignment.",
    stack: ["Laravel 11", "PHP 8.2", "BNSP API"],
    category: "web",
    href: "https://lspv2.imhub.id",
  },
  {
    id: "skk-agency",
    image: "/projects/skk-agency.webp",
    title: "SKK Certification Agency",
    org: "Competency Certification Platform",
    description:
      "Catalogue and ordering platform for certification schemes with timeline-based admin notifications, an affiliate dashboard and Midtrans integration.",
    stack: ["Nuxt 4", "Nuxt UI", "Laravel API", "Midtrans"],
    category: "web",
    href: "https://lsp-agency.imhub.id",
  },
  {
    id: "pratama",
    image: "/projects/pratama.webp",
    title: "PRATAMA LMS",
    org: "Continuing Professional Development",
    description:
      "Learning management system with course completion detection from video and PDF progress, a Zoom live class flow and role-based redirects.",
    stack: ["Laravel 11", "Blade", "Alpine.js", "Tailwind CSS"],
    category: "web",
    href: "https://pratama.imhub.id",
  },
  {
    id: "payment-aggregator",
    title: "Payment Aggregator LPJK",
    org: "Ministry of Public Works",
    description:
      "Payment aggregator with verified webhooks and an operator dashboard.",
    stack: ["Nuxt 4", "Laravel 12", "Midtrans"],
    category: "web",
    href: "https://payment-aggregator.imhub.id",
  },
  {
    id: "dci",
    title: "Data Center Monitoring Dashboard",
    org: "Enterprise client · PT Integra Teknika",
    description:
      "Unified EMS and DCIM monitoring with a Golang polling backend over SNMP, Modbus and BACnet, multi-tenant operations and three-tier alert escalation.",
    stack: ["React", "Next.js", "Golang", "Turborepo", "SNMP", "Modbus"],
    category: "web",
  },
  {
    id: "nala2-vrx",
    title: "Nala2 VRX Arena",
    org: "Barunastra ITS · IRC 2027 exhibition",
    description:
      "Replica of the International RoboBoat Competition 2027 arena in Gazebo Harmonic and VRX with a WAM-V vessel, Tasks 1 to 5, a web scoreboard, PS4 joystick control and an automatic demo mode.",
    stack: ["ROS 2", "Gazebo Harmonic", "VRX", "Python"],
    category: "robotics",
  },
  {
    id: "inamarine",
    title: "Hand Gesture Boat Control",
    org: "Inamarine 2026",
    description:
      "Real-time autonomous boat control using MediaPipe 21-landmark hand detection and a TensorFlow Lite 3-class gesture classifier, simulated on the Nala2 USV in Gazebo.",
    stack: ["MediaPipe", "TensorFlow Lite", "OpenCV", "Gazebo"],
    category: "robotics",
  },
  {
    id: "nao-b401",
    image: "/projects/nao-b401.webp",
    title: "NAO Obstacle Avoidance",
    org: "Lab B401 training",
    description:
      "A 25-joint NAO humanoid in Webots that walks a 5 × 5 m arena with 12 obstacles without collisions or falls, using a 360° head-mounted LiDAR and RViz2 monitoring.",
    stack: ["Webots", "ROS 2", "LiDAR", "Python"],
    category: "robotics",
    href: "https://github.com/ahnafyura/webots-obstacle-avoidance-b401",
  },
  {
    id: "skyroute",
    image: "/projects/skyroute.webp",
    title: "SkyRoute Analytics",
    org: "Aviation case study",
    description:
      "Route analytics over an authentic domestic airline network with real-time No-Fly Zone geofencing that dynamically recalculates flight paths.",
    stack: ["Python", "Graph algorithms", "Geofencing"],
    category: "ai",
    href: "https://github.com/ahnafyura/SkyRoute",
  },
  {
    id: "bpdp",
    image: "/projects/bpdp.webp",
    title: "Coconut Plantation Digital Twin",
    org: "BPDP Student Research Competition",
    description:
      "Low-cost IoT digital twin of a smallholder coconut plantation that maps soil conditions per individual tree.",
    stack: ["IoT", "ESP32", "Spatial mapping"],
    category: "robotics",
    href: "https://github.com/ahnafyura/Lomba-bpdp",
  },
  {
    id: "arischain",
    title: "Arischain",
    org: "Decentralized arisan DApp",
    description:
      "A blockchain-based DApp that modernizes Indonesia's traditional arisan system using smart contracts on the Ethereum network.",
    stack: ["Blockchain", "Solidity", "Web3", "Smart Contracts"],
    category: "web",
    href: "https://github.com/ahnafyura/Arischain-Decentralized-Arisan-DApp",
    image: "/projects/arischain.webp",
  },
  {
    id: "fraud-gnn",
    title: "BPJS Fraud Detection GNN",
    description:
      "Fraud detection system integrating graph databases with Graph Neural Networks (GNN) and Louvain algorithms.",
    stack: ["Graph Neural Networks", "Python", "Data Science"],
    category: "ai",
    href: "https://github.com/ahnafyura/BPJS-Fraud-Detection-GNN",
    image: "/projects/fraud-detection.webp",
  },
  {
    id: "hybrid",
    title: "Hybrid Transformer-CNN Framework",
    description:
      "Research framework combining Transformer architecture and CNNs for granular policy evaluation and complex data analysis.",
    stack: ["Deep Learning", "Transformer", "CNN"],
    category: "ai",
    href: "https://landingpage-hybrid-model.vercel.app/",
    image: "/projects/hybrid-framework.webp",
  },
  {
    id: "emotion",
    title: "Face Emotion Recognition",
    description:
      "Real-time facial analysis application leveraging YOLOv8, Dlib and DeepFace to detect faces, landmarks and emotional states.",
    stack: ["YOLOv8", "DeepFace", "Python"],
    category: "ai",
    href: "https://github.com/ahnafyura/Face-emotion-recognition-yolov8n",
    image: "/projects/emotion.webp",
  },
  {
    id: "airdrawing",
    title: "AirDrawing",
    org: "Virtual painter",
    description:
      "Virtual canvas application that lets users draw in the air with hand gestures, powered by OpenCV and MediaPipe.",
    stack: ["Computer Vision", "MediaPipe", "Python"],
    category: "ai",
    href: "https://github.com/ahnafyura/AirDrawing",
    image: "/projects/airdrawing.webp",
  },
  {
    id: "car-game",
    title: "Hand Gesture Car Game",
    description:
      "2D racing game where players steer the car with real-time hand gestures detected through a webcam.",
    stack: ["Python", "OpenCV", "Pygame"],
    category: "ai",
    href: "https://github.com/ahnafyura/Car_Game_with_handGesture",
    image: "/projects/car-game.webp",
  },
  {
    id: "smart-room",
    image: "/projects/smart-room.webp",
    title: "Smart Room ESP32",
    org: "SMAN 19 Surabaya programming club",
    description:
      "Teaching project that integrates ESP32 hardware, DHT22 sensors, MQTT and a web dashboard.",
    stack: ["ESP32", "MQTT", "DHT22"],
    category: "robotics",
    href: "https://github.com/ahnafyura/smart-room-esp32",
  },
  {
    id: "bolu",
    title: "Bolu Malang Singosari",
    org: "Tlogomas branch",
    description:
      "One-page landing site with an animated hero, a catalogue of ten cake varieties with detail modals, ordering steps and location.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "web",
  },
  {
    id: "mcp",
    title: "MCP Tooling",
    org: "myITS and WhatsApp monitors",
    description:
      "MCP servers with background daemons that watch the myITS student portal and WhatsApp Web and surface important messages as summaries.",
    stack: ["Node.js", "TypeScript", "MCP", "Zod"],
    category: "ai",
  },
  {
    id: "usv-perception",
    title: "USV Perception System",
    org: "Barunastra ITS Roboboat · KKI 2026",
    description:
      "Pure-reactive sensor fusion for an unmanned surface vehicle in the VRX Gazebo simulator: YOLOv8 detects and classifies maritime objects such as buoys while LiDAR range constraints drive obstacle avoidance.",
    stack: ["Python", "ROS 2", "OpenCV", "YOLOv8", "LiDAR"],
    category: "robotics",
    badge: "Grand Champion",
  },
  {
    id: "djpi-perjadin",
    title: "DJPI Perjadin",
    org: "Ministry of Public Works",
    description:
      "Foundation of an official-travel administration app: multi-role authentication and authorisation, dashboard, mail sender, log viewer, reusable upload storage and a Docker development environment.",
    stack: ["Laravel 12", "Inertia.js", "Vue 3", "Vuetify 4"],
    category: "web",
  },
  {
    id: "edps",
    title: "E-DPS V2",
    org: "Ministry of Public Works · Ministry of Marine Affairs and Fisheries",
    description: "Second version of the E-DPS platform with Laravel API backends, delivered for two ministries.",
    stack: ["Laravel", "PHP", "Tailwind CSS"],
    category: "web",
  },
  {
    id: "vival",
    title: "Vival",
    org: "DJPS web and API",
    description: "Laravel API and a Nuxt (TypeScript) web front end for the Vival platform.",
    stack: ["Laravel", "Nuxt", "TypeScript", "Zod"],
    category: "web",
  },
  {
    id: "scpv2",
    title: "Sales Canvas Platform V2",
    org: "Cubiconia",
    description: "Backend (Laravel) and front end (Nuxt, TypeScript) for the second version of a sales platform.",
    stack: ["Laravel", "Nuxt", "TypeScript"],
    category: "web",
  },
  {
    id: "profit-sharing",
    image: "/projects/profit-sharing.webp",
    title: "Profit-Sharing Engine",
    org: "Cubiconia technical test",
    description:
      "Admins configure profit-sharing rules and every completed transaction is distributed to investors automatically under the rule active at that moment, without ever shifting already-settled transactions.",
    stack: ["TypeScript", "Node.js"],
    category: "web",
    href: "https://github.com/ahnafyura/Cubiconia-Technical-Test",
  },
  {
    id: "cryptodash",
    title: "CryptoDash v2",
    description: "Live crypto prices and an honest BTC 24-hour projection with calibrated uncertainty.",
    stack: ["TypeScript", "Forecasting"],
    category: "ai",
    href: "https://github.com/ahnafyura/cryptodash-v2",
  },
  {
    id: "gaotek-chatbot",
    title: "Internal AI Chatbot",
    org: "GAOTek Inc.",
    description:
      "AI-powered chatbot for internal use, with NLP and an optimised web-scraping module that feeds the conversational interface.",
    stack: ["Python", "NLP", "Web scraping"],
    category: "ai",
  },
  {
    id: "turtlesim-circle",
    title: "Circle Turtles",
    org: "ROS 2 demo simulation",
    description: "Turtlesim demo where turtles drive circles with ROS 2, from the Barunastra internship.",
    stack: ["ROS 2", "Python"],
    category: "robotics",
    href: "https://github.com/ahnafyura/turtlesim-circle",
  },
  {
    id: "stack2026",
    title: "STACK 2026 Hackathon",
    org: "GDGoC ITB · Smarter Campus and Learning",
    description: "Hackathon entry for Case 1, Smarter Campus and Learning.",
    stack: ["Hackathon"],
    category: "ai",
  },
];

/** The six projects shown on the home page, in display order. */
export const featuredIds = ["nsrf", "barunastra-web", "usv-perception", "dci", "mage12", "sadayana"] as const;

export const featuredProjects: Project[] = featuredIds
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));
