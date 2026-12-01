import type { ReactNode } from "react";
import { requireUserRole } from "@/lib/auth";

export default async function StudentDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUserRole("student");
  return children;
}
