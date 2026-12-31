"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCourseCheckout } from "@/lib/apiServices/checkoutActions";
import { formatCoursePrice } from "@/lib/course-utils";
import type {
  CheckoutFormInput,
  Course,
} from "@/lib/validators/course.validation";
import type { UserData } from "@/types";

export default function CheckoutForm({
  course,
  student,
}: {
  course: Course;
  student: UserData;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submitCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const input: CheckoutFormInput = {
      phone: String(formData.get("phone") ?? ""),
      address: String(formData.get("address") ?? ""),
      city: String(formData.get("city") ?? ""),
      postcode: String(formData.get("postcode") ?? ""),
      country: String(formData.get("country") ?? "Bangladesh"),
    };

    try {
      const checkout = await createCourseCheckout(course.id, input);
      window.location.assign(checkout.gatewayPageUrl);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Could not start checkout. Please try again.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <Card>
        <CardHeader>
          <CardTitle>Billing details</CardTitle>
          <CardDescription>
            Add the contact and address details SSLCommerz needs for payment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submitCheckout} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="buyer-name">Name</Label>
              <Input id="buyer-name" value={student.name} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="buyer-email">Email</Label>
              <Input id="buyer-email" value={student.email} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                defaultValue={student.phone ?? ""}
                required
                minLength={7}
                maxLength={30}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                name="address"
                autoComplete="street-address"
                required
                minLength={3}
                maxLength={200}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postcode">Postcode</Label>
                <Input
                  id="postcode"
                  name="postcode"
                  autoComplete="postal-code"
                  required
                  minLength={2}
                  maxLength={20}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                name="country"
                autoComplete="country-name"
                defaultValue="Bangladesh"
                required
                minLength={2}
                maxLength={100}
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <LoaderCircle className="animate-spin" aria-hidden="true" />
              ) : (
                <LockKeyhole aria-hidden="true" />
              )}
              {isSubmitting ? "Starting secure checkout…" : "Pay with SSLCommerz"}
              {!isSubmitting && <ArrowRight aria-hidden="true" />}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="font-semibold">{course.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {course.category} · {course.mentor.name}
            </p>
          </div>
          <div className="flex justify-between border-t pt-4">
            <span>Total</span>
            <span className="font-bold">{formatCoursePrice(course.price)}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Payment is confirmed only after the server verifies it with
            SSLCommerz.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
