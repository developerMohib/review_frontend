import Link from "next/link";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function ServiceError({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <Alert variant="destructive">
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <span>{message}</span>
          <Button render={<Link href="/services" />} variant="outline">
            Browse services
          </Button>
        </AlertDescription>
      </Alert>
    </main>
  );
}
