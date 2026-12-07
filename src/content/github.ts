export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  href: string;
}

/** Mirrors the "Pinned" section of github.com/ahnafyura (snapshot, refresh when pins change). */
export const pinnedRepos: PinnedRepo[] = [
  {
    name: "Arischain-Decentralized-Arisan-DApp",
    description:
      "Arischain is a blockchain-based DApp that modernizes Indonesia's traditional arisan system using smart contracts on Ethereum.",
    language: "CSS",
    languageColor: "#663399",
    stars: 5,
    forks: 2,
    href: "https://github.com/ahnafyura/Arischain-Decentralized-Arisan-DApp",
  },
  {
    name: "Face-emotion-recognition-yolov8n",
    description:
      "A real-time facial analysis application using YOLOv8, dlib, and DeepFace to detect faces, key landmarks, and emotions from a webcam feed.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 5,
    forks: 0,
    href: "https://github.com/ahnafyura/Face-emotion-recognition-yolov8n",
  },
  {
    name: "BPJS-Fraud-Detection-GNN",
    description:
      "Grafana: Integrasi Graph Database untuk Fraud Detection dengan Graph Neural Network & Algoritma Louvain",
    language: "Python",
    languageColor: "#3572A5",
    stars: 5,
    forks: 0,
    href: "https://github.com/ahnafyura/BPJS-Fraud-Detection-GNN",
  },
  {
    name: "magang-perception-PGR",
    description: "Starter Magang PGR Barunastra ITS: Perception (kamera, YOLO, LiDAR, fusion) di VRX",
    language: "Python",
    languageColor: "#3572A5",
    stars: 1,
    forks: 0,
    href: "https://github.com/ahnafyura/magang-perception-PGR",
  },
  {
    name: "cryptodash-v2",
    description: "Live crypto prices and an honest BTC 24-hour projection with calibrated uncertainty",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 0,
    forks: 0,
    href: "https://github.com/ahnafyura/cryptodash-v2",
  },
  {
    name: "webots-obstacle-avoidance-b401",
    description:
      "Tugas Pelatihan Lab B401: robot obstacle avoidance di Webots (Lidar 360° + ultrasonik, Python): 0 tabrakan dalam 40 menit uji",
    language: "Python",
    languageColor: "#3572A5",
    stars: 0,
    forks: 0,
    href: "https://github.com/ahnafyura/webots-obstacle-avoidance-b401",
  },
];
