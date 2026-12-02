"use client";

import { useState } from "react";
import type { UserRole } from "@/types/user";
import InscriptionForm from "@/components/auth/InscriptionForm";
import RoleToggle from "@/components/auth/RoleToggle";

export default function InscriptionPage() {
  const [role, setRole] = useState<UserRole>("lecteur");

  return (
    <>
      <RoleToggle value={role} onChange={setRole} />
      <InscriptionForm role={role} />
    </>
  );
}
