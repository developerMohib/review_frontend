import { notFound } from "next/navigation";

import ServiceDetails from "@/components/services/ServiceDetails";
import ServiceError from "@/components/services/ServiceError";
import {
  getPublicService,
  getPublicServiceSlots,
} from "@/lib/apiServices/serviceService";

interface ServiceDetailsPageProps {
  params: Promise<{ serviceId: string }>;
}

export default async function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  const { serviceId } = await params;

  let serviceState:
    | { ok: true; service: Awaited<ReturnType<typeof getPublicService>> }
    | { ok: false; message: string };
  try {
    const service = await getPublicService(serviceId);
    serviceState = { ok: true, service };
  } catch (error) {
    serviceState = {
      ok: false,
      message:
        error instanceof Error ? error.message : "Could not load this service.",
    };
  }

  if (!serviceState.ok) {
    return (
      <ServiceError
        title="Service is unavailable"
        message={serviceState.message}
      />
    );
  }

  if (!serviceState.service) {
    notFound();
  }

  let slotsState:
    | { ok: true; slots: Awaited<ReturnType<typeof getPublicServiceSlots>>["slots"] }
    | { ok: false; message: string };
  try {
    const result = await getPublicServiceSlots(serviceId, {
      page: 1,
      limit: 100,
      availableOnly: true,
    });
    slotsState = { ok: true, slots: result.slots };
  } catch (error) {
    slotsState = {
      ok: false,
      message:
        error instanceof Error ? error.message : "Could not load free slots.",
    };
  }

  return (
    <ServiceDetails
      service={serviceState.service}
      freeSlots={slotsState.ok ? slotsState.slots : []}
      slotsError={slotsState.ok ? undefined : slotsState.message}
    />
  );
}
