import { profile, socials } from "@/content/profile";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-paper">
      <div className="container-x section-y">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
          Let&apos;s build something that <span className="italic aurora-text">works.</span>
        </h2>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block py-2 text-[0.95rem] underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:decoration-ink min-[380px]:text-base sm:text-lg">
          {profile.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="btn-light">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm text-mute">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  );
}
