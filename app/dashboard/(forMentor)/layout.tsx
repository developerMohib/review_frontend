import type { ReactNode } from "react";
import { requireUserRole } from "@/lib/auth";

export default async function MentorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUserRole("mentor", "admin");
  return children;
}
