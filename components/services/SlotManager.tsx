"use client";

import { useState, type FormEvent } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createMentorSlot,
  deleteMentorSlot,
  updateMentorSlot,
} from "@/lib/apiServices/serviceService";
import {
  mentorSlotFormSchema,
  type Slot,
} from "@/lib/validators/service.validation";

const toLocalInputValue = (value: string) => {
  const date = new Date(value);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 16);
};

const toIsoString = (value: string) =>
  value ? new Date(value).toISOString() : "";

function SlotEditor({
  slot,
  onUpdated,
  onDeleted,
}: {
  slot: Slot;
  onUpdated: (slot: Slot) => void;
  onDeleted: (slotId: string) => void;
}) {
  const [startTime, setStartTime] = useState(toLocalInputValue(slot.startTime));
  const [endTime, setEndTime] = useState(toLocalInputValue(slot.endTime));
  const [isBooked, setIsBooked] = useState(slot.isBooked);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    let startTimeIso = "";
    let endTimeIso = "";
    try {
      startTimeIso = toIsoString(startTime);
      endTimeIso = toIsoString(endTime);
    } catch {
      setError("Enter a valid start and end time.");
      return;
    }

    const parsed = mentorSlotFormSchema.safeParse({
      startTime: startTimeIso,
      endTime: endTimeIso,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the slot times.");
      return;
    }

    setIsSaving(true);
    try {
      const updated = await updateMentorSlot(slot.id, {
        ...parsed.data,
        isBooked,
      });
      onUpdated(updated);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not update this slot.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete this slot?")) {
      return;
    }

    setError(null);
    setIsSaving(true);
    try {
      await deleteMentorSlot(slot.id);
      onDeleted(slot.id);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not delete this slot.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-3 rounded-lg border p-4">
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium">Starts</span>
          <input
            type="datetime-local"
            required
            value={startTime}
            onChange={(event) => setStartTime(event.currentTarget.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium">Ends</span>
          <input
            type="datetime-local"
            required
            value={endTime}
            onChange={(event) => setEndTime(event.currentTarget.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={isBooked}
          onChange={(event) => setIsBooked(event.currentTarget.checked)}
        />
        Mark as booked
        <Badge variant={isBooked ? "secondary" : "outline"}>
          {isBooked ? "Booked" : "Free"}
        </Badge>
      </label>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={isSaving}>
          Save slot
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={isSaving}
          onClick={remove}
        >
          Delete slot
        </Button>
      </div>
    </form>
  );
}

export default function SlotManager({
  serviceId,
  initialSlots,
}: {
  serviceId: string;
  initialSlots: Slot[];
}) {
  const [slots, setSlots] = useState(initialSlots);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    let startTimeIso = "";
    let endTimeIso = "";
    try {
      startTimeIso = toIsoString(startTime);
      endTimeIso = toIsoString(endTime);
    } catch {
      setError("Enter a valid start and end time.");
      return;
    }

    const parsed = mentorSlotFormSchema.safeParse({
      startTime: startTimeIso,
      endTime: endTimeIso,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the slot times.");
      return;
    }

    setIsCreating(true);
    try {
      const slot = await createMentorSlot(serviceId, parsed.data);
      setSlots((current) =>
        [...current, slot].sort(
          (left, right) =>
            new Date(left.startTime).getTime() -
            new Date(right.startTime).getTime(),
        ),
      );
      setStartTime("");
      setEndTime("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not create this slot.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage slots</CardTitle>
        <CardDescription>
          Create, edit, or remove times for this service. Slots with bookings
          cannot be deleted.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={create} className="space-y-3 rounded-lg border p-4">
          <h3 className="font-medium">Add a time slot</h3>
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Could not add slot</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span className="font-medium">Starts</span>
              <input
                type="datetime-local"
                required
                value={startTime}
                onChange={(event) => setStartTime(event.currentTarget.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3"
              />
            </label>
            <label className="space-y-1 text-sm">
              <span className="font-medium">Ends</span>
              <input
                type="datetime-local"
                required
                value={endTime}
                onChange={(event) => setEndTime(event.currentTarget.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3"
              />
            </label>
          </div>
          <Button type="submit" disabled={isCreating}>
            {isCreating ? "Adding..." : "Add slot"}
          </Button>
        </form>

        {slots.length === 0 ? (
          <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            No slots yet. Add your first time above.
          </p>
        ) : (
          <div className="space-y-3">
            {slots.map((slot) => (
              <SlotEditor
                key={slot.id}
                slot={slot}
                onUpdated={(updatedSlot) =>
                  setSlots((current) =>
                    current.map((item) =>
                      item.id === updatedSlot.id ? updatedSlot : item,
                    ),
                  )
                }
                onDeleted={(slotId) =>
                  setSlots((current) =>
                    current.filter((item) => item.id !== slotId),
                  )
                }
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
