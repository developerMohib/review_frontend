import ServiceCatalog from "@/components/services/ServiceCatalog";
import ServiceError from "@/components/services/ServiceError";
import { getPublicServices } from "@/lib/apiServices/serviceService";
import { serviceQuerySchema } from "@/lib/validators/service.validation";

interface ServicesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const rawParams = await searchParams;
  const parsedQuery = serviceQuerySchema.safeParse(rawParams);

  if (!parsedQuery.success) {
    return (
      <ServiceError
        title="Invalid service filters"
        message="Some URL filters are invalid. Remove them or start a new search."
      />
    );
  }

  let state:
    | { ok: true; result: Awaited<ReturnType<typeof getPublicServices>> }
    | { ok: false; message: string };
  try {
    state = { ok: true, result: await getPublicServices(parsedQuery.data) };
  } catch (error) {
    state = {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not load services right now.",
    };
  }

  if (!state.ok) {
    return <ServiceError title="Services are unavailable" message={state.message} />;
  }

  return (
    <ServiceCatalog
      services={state.result.services}
      pagination={state.result.pagination}
      query={parsedQuery.data}
    />
  );
}
