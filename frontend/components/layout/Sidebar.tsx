"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { href: "/home", label: "Accueil" },
  { href: "/articles", label: "Articles" },
  { href: "/regions/europe", label: "Regions" },
  { href: "/auteurs", label: "Auteurs" },
  { href: "/apropos", label: "A propos" },
];

interface SidebarProps {
  children: React.ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  const { isAuthenticated, role, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/connexion");
  }

  return (
    <div className="drawer">
      <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">{children}</div>
      <div className="drawer-side z-[60]">
        <label htmlFor="mobile-drawer" aria-label="Fermer le menu" className="drawer-overlay" />
        <div className="min-h-full w-72 bg-[var(--color-sombre)] p-6">
          <div className="mb-8">
            <Link href="/home" className="font-[family-name:var(--font-playfair)] text-xl font-black text-white">
              Geo<span className="text-[var(--color-accent)]">Politica</span>
            </Link>
          </div>
          <ul className="menu gap-1 font-[family-name:var(--font-dm)] text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[var(--color-gris)] hover:text-white hover:bg-[#222]">
                  {link.label}
                </Link>
              </li>
            ))}
            {isAuthenticated && (
              <li>
                <Link href="/profil" className="text-[var(--color-gris)] hover:text-white hover:bg-[#222]">
                  Mon profil
                </Link>
              </li>
            )}
            {isAuthenticated && role === "auteur" && (
              <li>
                <Link href="/redaction" className="text-[var(--color-accent)] hover:text-white hover:bg-[#222]">
                  &#9999;&#65039; Redaction
                </Link>
              </li>
            )}
          </ul>
          <div className="mt-8 flex flex-col gap-2">
            {!isAuthenticated ? (
              <>
                <Link href="/connexion" className="btn btn-ghost btn-sm font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)] hover:text-white">
                  Connexion
                </Link>
                <Link href="/inscription" className="btn btn-sm bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] text-sm hover:bg-red-800">
                  S&#39;inscrire
                </Link>
              </>
            ) : (
              <button onClick={handleLogout} className="btn btn-ghost btn-sm font-[family-name:var(--font-dm)] text-sm text-[var(--color-accent)]">
                Deconnexion
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
