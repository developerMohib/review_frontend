import "server-only";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/apiServices/authService";
import type { UserRole } from "@/types";

export async function requireUserRole(
  ...allowedRoles: UserRole[]
) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!allowedRoles.includes(user.role)) {
    redirect("/dashboard");
  }

  return user;
}
