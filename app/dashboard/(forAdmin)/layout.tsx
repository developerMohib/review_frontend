import type { ReactNode } from "react";
import { requireUserRole } from "@/lib/auth";

export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUserRole("admin");
  return children;
}
