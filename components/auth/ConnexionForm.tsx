"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { UserRole } from "@/types/user";
import { useAuth } from "@/context/AuthContext";

interface ConnexionFormProps {
  role: UserRole;
}

export default function ConnexionForm({ role }: ConnexionFormProps) {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function validateEmail(v: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !validateEmail(email)) {
      setError("Veuillez entrer un email valide.");
      return;
    }
    if (!password.trim()) {
      setError("Le mot de passe est requis.");
      return;
    }

    const success = login(email, password, role);
    if (success) {
      router.push("/home");
    } else {
      setError("Email ou mot de passe incorrect.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <p className="text-center font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)]">
        Connectez-vous a votre compte
      </p>

      {error && (
        <div role="alert" className="alert alert-error text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        <label className="form-control w-full">
          <div className="label">
            <span className="label-text font-[family-name:var(--font-dm)]">Email</span>
          </div>
          <input
            type="email"
            placeholder="votre@email.com"
            className="input input-bordered w-full font-[family-name:var(--font-dm)]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="form-control w-full">
          <div className="label">
            <span className="label-text font-[family-name:var(--font-dm)]">Mot de passe</span>
          </div>
          <input
            type="password"
            placeholder="........"
            className="input input-bordered w-full font-[family-name:var(--font-dm)]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>

      <button
        type="submit"
        className="btn w-full bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] font-bold hover:bg-red-800"
      >
        Se connecter
      </button>

      <p className="text-center font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)]">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-[var(--color-accent)] hover:underline">
          S&#39;inscrire
        </Link>
      </p>
    </form>
  );
}
