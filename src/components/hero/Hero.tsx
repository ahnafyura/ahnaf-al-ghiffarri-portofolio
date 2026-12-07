import Image from "next/image";
import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { pinnedRepos } from "@/content/github";
import { HeroMotion } from "./HeroMotion";
import { WarpWord } from "@/components/ui/WarpWord";
import { RepoCard } from "@/components/ui/RepoCard";

const word = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const n = pinnedRepos.length;

  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-24 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[75%] bg-[radial-gradient(60%_65%_at_50%_0%,rgba(59,130,246,0.38),rgba(56,189,248,0.2)_55%,transparent_80%)]"
      />

      <HeroMotion>
        <div className="container-x relative text-center">
          <p className="eyebrow hero-fade" style={{ "--d": "0ms" } as CSSProperties}>
            {profile.headline}
          </p>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-[2.35rem] leading-[1.02] tracking-tight min-[400px]:text-[2.9rem] sm:text-7xl lg:text-[5rem]">
            <span className="hero-word" style={word(0)}>Building</span>{" "}
            <span className="hero-word" style={word(1)}>systems</span>{" "}
            <span className="hero-word" style={word(2)}>that</span>
            <br />
            <span className="hero-word" style={word(3)}>
              <WarpWord word="see, move" />
            </span>{" "}
            <span className="hero-word italic" style={word(4)}>&amp;</span>{" "}
            <span className="hero-word italic" style={word(5)}>scale.</span>
          </h1>

          <p className="hero-fade mx-auto mt-5 max-w-xl text-base text-mute sm:text-lg" style={{ "--d": "700ms" } as CSSProperties}>
            I&apos;m {profile.shortName}: a Computer Engineering student who ships Computer Vision for autonomous vessels,
            live monitoring dashboards and public-sector web platforms.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-3" style={{ "--d": "850ms" } as CSSProperties}>
            <a href={profile.cvPath} download className="btn-brand">
              Download CV <span aria-hidden>↓</span>
            </a>
            <a href="#projects" className="btn-light">
              View projects <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div
          data-ring
          aria-label="Pinned GitHub repositories orbiting the portrait. Drag to spin."
          className="relative mx-auto -mt-2 h-[28rem] max-w-6xl sm:-mt-8 cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[36rem] [--rx:112px] [--rz:50px] sm:[--rx:360px] sm:[--rz:150px]"
          style={{ perspective: "1300px" }}
        >
          <div className="parallax-slow absolute inset-x-0 bottom-0 z-10 mx-auto h-[94%] w-[min(78%,24rem)] [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)]">
            <Image
              src="/photo/ahnaf-hero.webp"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width:640px) 384px, 78vw"
              className="pointer-events-none object-contain object-bottom"
            />
          </div>

          {pinnedRepos.map((r, i) => {
            const a = (360 / n) * i;
            const front = Math.cos((a * Math.PI) / 180) > 0;
            return (
              <a
                key={r.name}
                data-card
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                aria-label={`${r.name} on GitHub (opens in a new tab)`}
                className={`orbit-card block w-32 sm:w-60 ${front ? "z-20" : "z-[5]"}`}
                style={
                  {
                    "--a": `${a}deg`,
                    transform:
                      "translate(-50%,-50%) translate3d(calc(sin(var(--a)) * var(--rx)), 0, calc(cos(var(--a)) * var(--rz))) rotateY(calc(sin(var(--a)) * -32deg))",
                    opacity: front ? 1 : 0.55,
                  } as CSSProperties
                }
              >
                <RepoCard repo={r} />
              </a>
            );
          })}
        </div>
      </HeroMotion>
    </section>
  );
}
