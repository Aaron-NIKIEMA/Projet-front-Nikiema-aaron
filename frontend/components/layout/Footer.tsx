import Link from "next/link";

const navigationLinks = [
  { href: "/home", label: "Accueil" },
  { href: "/articles", label: "Articles" },
  { href: "/apropos", label: "À propos" },
];

const regionLinks = [
  { href: "/regions/afrique", label: "Afrique" },
  { href: "/regions/europe", label: "Europe" },
  { href: "/regions/asie-pacifique", label: "Asie-Pacifique" },
  { href: "/regions/ameriques", label: "Amériques" },
  { href: "/regions/moyen-orient", label: "Moyen-Orient" },
];

const legalLinks = [
  { href: "#", label: "Mentions légales" },
  { href: "#", label: "Politique de confidentialité" },
  { href: "#", label: "CGU" },
];

export default function Footer() {
  return (
    <footer className="footer sm:footer-horizontal bg-base-300 text-base-content p-10">
      <nav>
        <h6 className="footer-title">Navigation</h6>
        {navigationLinks.map((link) => (
          <Link key={link.href} href={link.href} className="link link-hover">
            {link.label}
          </Link>
        ))}
      </nav>
      <nav>
        <h6 className="footer-title">Régions</h6>
        {regionLinks.map((link) => (
          <Link key={link.href} href={link.href} className="link link-hover">
            {link.label}
          </Link>
        ))}
      </nav>
      <nav>
        <h6 className="footer-title">Légal</h6>
        <div className="grid grid-flow-col gap-4">
          {legalLinks.map((link) => (
            <Link key={link.label} href={link.href} className="link link-hover">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </footer>
  );
}