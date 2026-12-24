import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service, Slot } from "@/lib/validators/service.validation";

const formatSlotTime = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function ServiceDetails({
  service,
  freeSlots,
  slotsError,
}: {
  service: Service;
  freeSlots: Slot[];
  slotsError?: string;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Button
        render={<Link href="/services" />}
        variant="ghost"
        className="-ml-3"
      >
        ← Back to services
      </Button>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="secondary">{service.category}</Badge>
            <span className="text-xl font-semibold">
              {service.price.toFixed(2)}
            </span>
          </div>
          <CardTitle className="text-3xl">{service.title}</CardTitle>
          <CardDescription className="text-base">
            By {service.mentor.user.name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap leading-7 text-muted-foreground">
            {service.description}
          </p>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Available time slots</h2>
          <p className="text-sm text-muted-foreground">
            Choose from this mentor&apos;s unbooked times.
          </p>
        </div>

        {slotsError ? (
          <Card>
            <CardContent className="p-5 text-sm text-destructive" role="alert">
              Could not load available slots: {slotsError}
            </CardContent>
          </Card>
        ) : freeSlots.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-sm text-muted-foreground">
              No free slots are available right now. Please check back later.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {freeSlots.map((slot) => (
              <Card key={slot.id}>
                <CardContent className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="font-medium">{formatSlotTime(slot.startTime)}</p>
                    <p className="text-sm text-muted-foreground">
                      Until {formatSlotTime(slot.endTime)}
                    </p>
                  </div>
                  <Badge variant="outline">Free</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
