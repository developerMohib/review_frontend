"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { deleteMentorService } from "@/lib/apiServices/serviceService";

export default function ServiceDeleteButton({
  serviceId,
}: {
  serviceId: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = () => {
    if (!window.confirm("Delete this service? Services with bookings cannot be deleted.")) {
      return;
    }

    setError(null);
    startTransition(async () => {
      try {
        await deleteMentorService(serviceId);
        router.refresh();
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not delete this service.",
        );
      }
    });
  };

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={isPending}
        onClick={handleDelete}
      >
        {isPending ? "Deleting..." : "Delete service"}
      </Button>
      {error && (
        <p role="alert" className="max-w-64 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
