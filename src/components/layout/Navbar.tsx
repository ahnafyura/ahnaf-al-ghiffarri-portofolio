import { profile } from "@/content/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

/** Server component: the mobile menu is a native <details>, no client JS. */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary"
        className="glass mx-auto flex max-w-3xl items-center justify-between rounded-full px-5 py-2.5"
      >
        <a href="#top" className="font-display text-xl italic leading-none">
          {profile.shortName}
        </a>

        <ul className="hidden items-center gap-6 text-sm text-mute sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={profile.cvPath} download className="hidden rounded-full bg-ink px-4 py-1.5 text-sm text-paper sm:inline-block">
          CV
        </a>

        <details className="group relative sm:hidden">
          <summary className="cursor-pointer list-none rounded-full bg-ink px-4 py-1.5 text-sm text-paper [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <ul className="glass absolute right-0 mt-3 w-48 rounded-2xl p-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-xl px-3 py-2 hover:bg-white/70">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cvPath} download className="block rounded-xl px-3 py-2 font-medium hover:bg-white/70">
                Download CV
              </a>
            </li>
          </ul>
        </details>
      </nav>
    </header>
  );
}
