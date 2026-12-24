import "server-only";

import { cookies } from "next/headers";
import {
  checkoutResponseSchema,
  courseOrderResponseSchema,
  type CheckoutFormData,
} from "@/lib/validators/course.validation";

const getApiUrl = () => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  return apiUrl.replace(/\/+$/, "");
};

const getAuthCookie = async () => {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    throw new Error("Please sign in before checkout.");
  }

  return `token=${token}`;
};

const readErrorMessage = (body: unknown, status: number) => {
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof body.message === "string"
  ) {
    return body.message;
  }

  return `Order request failed (${status}).`;
};

export async function getStudentCourseOrder(bookingId: string) {
  const response = await fetch(
    `${getApiUrl()}/payments/bookings/${encodeURIComponent(bookingId)}`,
    {
      headers: { Cookie: await getAuthCookie() },
      cache: "no-store",
    },
  );

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error(`Order API returned invalid JSON (${response.status}).`);
  }

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error(readErrorMessage(body, response.status));
  }

  const parsed = courseOrderResponseSchema.safeParse(body);
  if (!parsed.success) {
    throw new Error("Order API returned invalid order data.");
  }

  return parsed.data.data;
}

export async function startCourseCheckout(
  courseId: string,
  input: CheckoutFormData,
) {
  const response = await fetch(
    `${getApiUrl()}/payments/checkout/${encodeURIComponent(courseId)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: await getAuthCookie(),
      },
      body: JSON.stringify(input),
      cache: "no-store",
    },
  );

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error(`Checkout API returned invalid JSON (${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(readErrorMessage(body, response.status));
  }

  const parsed = checkoutResponseSchema.safeParse(body);
  if (!parsed.success) {
    throw new Error("Checkout API returned invalid checkout data.");
  }

  return parsed.data.data;
}
