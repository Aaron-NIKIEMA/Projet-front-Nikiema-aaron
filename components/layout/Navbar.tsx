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

export default function Navbar() {
  const { user, role, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/connexion");
  }

  const initials = user?.nom
    ? user.nom
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <div className="navbar sticky top-0 z-50 border-b-2 border-red-700 bg-[var(--color-paper)] px-4">
      {/* Mobile burger */}
      <div className="navbar-start">
        <label
          htmlFor="mobile-drawer"
          className="btn btn-ghost lg:hidden"
          aria-label="Ouvrir le menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <Link href="/home" className="font-[family-name:var(--font-playfair)] text-2xl font-black text-[var(--color-encre)]">
          Geo<span className="text-[var(--color-accent)]">Politica</span>
        </Link>
      </div>

      {/* Desktop nav links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 font-[family-name:var(--font-dm)] text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[var(--color-encre)] hover:text-[var(--color-accent)]">
                {link.label}
              </Link>
            </li>
          ))}
          {isAuthenticated && role === "auteur" && (
            <li>
              <Link href="/redaction" className="btn btn-sm bg-[var(--color-accent)] border-[var(--color-accent)] text-white hover:bg-red-800 font-[family-name:var(--font-dm)]">
                &#9999;&#65039; Redaction
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* Right side */}
      <div className="navbar-end gap-2">
        {!isAuthenticated ? (
          <>
            <Link href="/connexion" className="btn btn-ghost btn-sm font-[family-name:var(--font-dm)] text-sm text-[var(--color-encre)]">
              Connexion
            </Link>
            <Link href="/inscription" className="btn btn-sm bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] text-sm hover:bg-red-800">
              S&#39;inscrire
            </Link>
          </>
        ) : (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-[var(--color-accent)] text-white rounded-full w-10">
                <span className="text-sm font-[family-name:var(--font-dm)]">{initials}</span>
              </div>
            </div>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow font-[family-name:var(--font-dm)] text-sm">
              <li>
                <Link href="/profil">Mon profil</Link>
              </li>
              {role === "auteur" && (
                <li>
                  <Link href="/redaction">Mon espace redaction</Link>
                </li>
              )}
              <li>
                <button onClick={handleLogout} className="text-[var(--color-accent)]">
                  Deconnexion
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
