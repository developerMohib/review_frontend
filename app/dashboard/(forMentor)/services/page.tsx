import Link from "next/link";

import ServiceDeleteButton from "@/components/services/ServiceDeleteButton";
import ServiceError from "@/components/services/ServiceError";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getMyServices } from "@/lib/apiServices/serviceService";
import { requireUserRole } from "@/lib/auth";

export default async function MentorServicesPage() {
  await requireUserRole("mentor");

  let state:
    | { ok: true; services: Awaited<ReturnType<typeof getMyServices>> }
    | { ok: false; message: string };
  try {
    state = { ok: true, services: await getMyServices() };
  } catch (error) {
    state = {
      ok: false,
      message:
        error instanceof Error ? error.message : "Please try again later.",
    };
  }

  if (!state.ok) {
    return (
      <ServiceError
        title="Could not load your services"
        message={state.message}
      />
    );
  }

  const { services } = state;
  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My services</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage your services and available time slots.
          </p>
        </div>
        <Button render={<Link href="/dashboard/services/new" />}>
          Create service
        </Button>
      </header>

      {services.length === 0 ? (
        <Card>
          <CardContent className="space-y-3 p-8 text-center">
            <CardTitle>No services yet</CardTitle>
            <CardDescription>
              Create a service to publish your offering and availability.
            </CardDescription>
            <Button render={<Link href="/dashboard/services/new" />}>
              Create your first service
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardTitle>{service.title}</CardTitle>
                  <Badge variant="outline">{service.category}</Badge>
                </div>
                <CardDescription className="line-clamp-3">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm">
                  <span className="font-semibold">
                    {service.price.toFixed(2)}
                  </span>
                  <span className="ml-3 text-muted-foreground">
                    {service.slots?.length ?? 0} slots
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    render={
                      <Link
                        href={`/dashboard/services/${encodeURIComponent(service.id)}/edit`}
                      />
                    }
                    variant="outline"
                    size="sm"
                  >
                    Edit
                  </Button>
                  <ServiceDeleteButton serviceId={service.id} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
