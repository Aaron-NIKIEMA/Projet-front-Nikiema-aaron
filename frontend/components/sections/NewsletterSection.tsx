"use client";

import { useState } from "react";
import Titre from "@/components/typography/Titre";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: intégrer avec l'API
    setEmail("");
    alert("Merci pour votre inscription !");
  }

  return (
    <section className="bg-[var(--color-sombre)] py-16 px-4">
      <div className="mx-auto max-w-2xl text-center">
        <Titre as="h2" className="text-white">
          Restez informé
        </Titre>
        <p className="mt-3 mb-8 font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          Recevez chaque semaine nos analyses et décryptages directement dans votre boîte mail.
        </p>
        <form onSubmit={handleSubmit} className="flex justify-center">
          <div className="join w-full max-w-md">
            <input
              type="email"
              placeholder="votre@email.com"
              className="input input-bordered join-item flex-1 bg-[#111] border-[#333] text-white font-[family-name:var(--font-dm)] placeholder:text-[var(--color-gris)]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn join-item bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] font-bold hover:bg-red-800"
            >
              S&apos;abonner
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
