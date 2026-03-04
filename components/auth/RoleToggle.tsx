"use client";

import type { UserRole } from "@/types/user";

interface RoleToggleProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}

export default function RoleToggle({ value, onChange }: RoleToggleProps) {
  return (
    <div role="tablist" className="tabs tabs-boxed mb-6 bg-base-200">
      <button
        type="button"
        role="tab"
        className={`tab font-[family-name:var(--font-dm)] text-sm font-medium transition-colors ${
          value === "lecteur"
            ? "bg-[#c0392b] text-white"
            : "text-[var(--color-gris)]"
        }`}
        onClick={() => onChange("lecteur")}
      >
        Lecteur
      </button>
      <button
        type="button"
        role="tab"
        className={`tab font-[family-name:var(--font-dm)] text-sm font-medium transition-colors ${
          value === "auteur"
            ? "bg-[#c0392b] text-white"
            : "text-[var(--color-gris)]"
        }`}
        onClick={() => onChange("auteur")}
      >
        Auteur
      </button>
    </div>
  );
}
