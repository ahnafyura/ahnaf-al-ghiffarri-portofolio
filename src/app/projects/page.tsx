import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectBrowser } from "@/components/sections/ProjectBrowser";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All projects | Ahnaf Al Ghiffarri Ahtasyafi",
  description: "Every web, AI and robotics project by Ahnaf Al Ghiffarri Ahtasyafi, searchable by stack and category.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="container-x pb-24 pt-32 sm:pt-40">
        <Link href="/" className="font-mono text-sm text-mute hover:text-ink">
          ← Back home
        </Link>
        <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-7xl">
          All <span className="italic aurora-text">projects.</span>
        </h1>
        <p className="mt-4 max-w-xl text-mute">
          {projects.length} projects across web, AI and robotics. Client work without a public link is listed for completeness.
        </p>
        <div className="mt-12">
          <ProjectBrowser />
        </div>
      </main>
      <Footer />
    </>
  );
}
