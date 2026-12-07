import Image from "next/image";
import { profile } from "@/content/profile";
import { HeroMotion } from "./HeroMotion";
import { WarpWord } from "@/components/ui/WarpWord";

interface FloatCard {
  title: string;
  meta: string;
  className: string;
}

/** Positioned around the portrait, like the reference. Order = card index in the WASM buffer. */
const cards: FloatCard[] = [
  {
    title: "Grand Champion",
    meta: "Indonesian Ship Contest 2026",
    className: "left-[1%] top-[58%] w-36 sm:left-[6%] sm:top-[14%] sm:w-52",
  },
  {
    title: "Top 5 · UN AI Hackathon",
    meta: "Digital trade regulations",
    className: "right-[1%] top-[42%] w-36 sm:right-[6%] sm:top-[10%] sm:w-52",
  },
  {
    title: "Full Stack Developer",
    meta: "Cubiconia · Integra",
    className: "left-[0%] bottom-[22%] hidden w-48 sm:block sm:left-[10%]",
  },
  {
    title: "Computer Vision · ROS 2",
    meta: "Barunastra ITS Roboboat",
    className: "right-[0%] bottom-[18%] hidden w-48 sm:block sm:right-[9%]",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-24 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(196,249,140,0.35),rgba(191,224,240,0.25)_55%,transparent_80%)]"
      />

      <HeroMotion>
        <div className="container-x relative text-center">
          <p className="eyebrow">{profile.headline}</p>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-[2.35rem] min-[400px]:text-[2.9rem] leading-[1.02] tracking-tight sm:text-7xl lg:text-[5rem]">
            Building systems that
            <br />
            <WarpWord word="see, move" /> <span className="italic">&amp; scale.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-mute sm:text-lg">
            I&apos;m {profile.shortName}: a Computer Engineering student who ships Computer Vision for autonomous
            vessels, live monitoring dashboards and public-sector web platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={profile.cvPath} download className="btn-dark">
              Download CV <span aria-hidden>↓</span>
            </a>
            <a href="#projects" className="btn-light">
              View projects <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-4 h-[30rem] max-w-5xl sm:h-[34rem]">
          <div className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-[min(88%,26rem)]">
            <Image
              src="/photo/ahnaf-hero.webp"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width:640px) 416px, 88vw"
              className="object-contain object-bottom"
            />
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />

          {cards.map((c) => (
            <div
              key={c.title}
              data-card
              className={`glass absolute rounded-2xl p-3.5 text-left will-change-transform sm:p-4 ${c.className}`}
            >
              <p className="text-sm font-medium leading-tight">{c.title}</p>
              <p className="mt-1 text-xs text-mute">{c.meta}</p>
            </div>
          ))}
        </div>
      </HeroMotion>
    </section>
  );
}
