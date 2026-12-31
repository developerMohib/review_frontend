"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service } from "@/lib/validators/service.validation";
import { mentorServiceFormSchema } from "@/lib/validators/service.validation";
import {
  createMentorService,
  updateMentorService,
} from "@/lib/apiServices/serviceService";

export default function ServiceForm({ service }: { service?: Service }) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const input = {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      category: String(formData.get("category") ?? ""),
      price: String(formData.get("price") ?? ""),
    };
    const parsed = mentorServiceFormSchema.safeParse(input);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the service details.");
      return;
    }

    setIsSaving(true);
    try {
      if (service) {
        await updateMentorService(service.id, parsed.data);
      } else {
        await createMentorService(parsed.data);
      }

      router.push("/dashboard/services");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not save this service.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{service ? "Edit service" : "Create a service"}</CardTitle>
        <CardDescription>
          Describe your offering and set its price. You can manage its slots
          {service ? " below." : " after creating it."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Could not save service</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <label className="block space-y-2 text-sm font-medium">
            Title
            <input
              name="title"
              required
              minLength={2}
              maxLength={120}
              defaultValue={service?.title ?? ""}
              className="h-10 w-full rounded-md border border-input bg-background px-3 font-normal"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium">
            Category
            <input
              name="category"
              required
              maxLength={80}
              defaultValue={service?.category ?? ""}
              className="h-10 w-full rounded-md border border-input bg-background px-3 font-normal"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium">
            Description
            <textarea
              name="description"
              required
              maxLength={10_000}
              rows={6}
              defaultValue={service?.description ?? ""}
              className="w-full rounded-md border border-input bg-background p-3 font-normal"
            />
          </label>

          <label className="block space-y-2 text-sm font-medium">
            Price
            <input
              name="price"
              type="number"
              min="0.01"
              max="99999999.99"
              step="0.01"
              required
              defaultValue={service?.price.toFixed(2) ?? ""}
              className="h-10 w-full rounded-md border border-input bg-background px-3 font-normal"
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={isSaving}>
              {isSaving
                ? "Saving..."
                : service
                  ? "Save changes"
                  : "Create service"}
            </Button>
            <Button
              render={<Link href="/dashboard/services" />}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
