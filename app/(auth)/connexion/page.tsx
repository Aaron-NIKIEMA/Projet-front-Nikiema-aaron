"use client";

import { useState } from "react";
import type { UserRole } from "@/types/user";
import ConnexionForm from "@/components/auth/ConnexionForm";
import RoleToggle from "@/components/auth/RoleToggle";

export default function ConnexionPage() {
  const [role, setRole] = useState<UserRole>("lecteur");

  return (
    <>
      <RoleToggle value={role} onChange={setRole} />
      <ConnexionForm role={role} />
    </>
  );
}
