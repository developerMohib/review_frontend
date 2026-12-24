import { notFound } from "next/navigation";

import ServiceError from "@/components/services/ServiceError";
import ServiceForm from "@/components/services/ServiceForm";
import SlotManager from "@/components/services/SlotManager";
import { getMyServices } from "@/lib/apiServices/serviceService";
import { requireUserRole } from "@/lib/auth";

interface EditMentorServicePageProps {
  params: Promise<{ serviceId: string }>;
}

export default async function EditMentorServicePage({
  params,
}: EditMentorServicePageProps) {
  await requireUserRole("mentor");
  const { serviceId } = await params;

  let services;
  try {
    services = await getMyServices();
  } catch (error) {
    return (
      <ServiceError
        title="Could not load this service"
        message={
          error instanceof Error
            ? error.message
            : "The service could not be found."
        }
      />
    );
  }

  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">
        Manage {service.title}
      </h1>
      <ServiceForm service={service} />
      <SlotManager serviceId={service.id} initialSlots={service.slots ?? []} />
    </main>
  );
}
