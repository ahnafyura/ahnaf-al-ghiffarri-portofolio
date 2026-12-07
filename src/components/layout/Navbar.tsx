import Link from "next/link";
import { profile } from "@/content/profile";
import { MobileMenu } from "./MobileMenu";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#research", label: "Research" },
  { href: "/#experience", label: "Experience" },
  { href: "/#achievements", label: "Awards" },
  { href: "/#contact", label: "Contact" },
];

/** Server component; only the mobile menu is a client island. */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary"
        className="glass mx-auto flex max-w-4xl items-center justify-between rounded-full px-5 py-2.5"
      >
        <Link href="/#top" className="inline-block py-2 font-display text-xl italic leading-none">
          {profile.shortName}
        </Link>

        <ul className="hidden items-center gap-5 text-sm text-mute sm:flex lg:gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.cvPath}
          download
          className="hidden rounded-full bg-ink px-4 py-1.5 text-sm text-paper sm:inline-block"
        >
          CV
        </a>

        <MobileMenu links={links} cvPath={profile.cvPath} />
      </nav>
    </header>
  );
}
