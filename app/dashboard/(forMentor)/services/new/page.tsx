import ServiceForm from "@/components/services/ServiceForm";
import { requireUserRole } from "@/lib/auth";

export default async function NewMentorServicePage() {
  await requireUserRole("mentor");

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Create a service</h1>
      <ServiceForm />
    </main>
  );
}
