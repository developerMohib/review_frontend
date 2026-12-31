"use server";

import { cookies } from "next/headers";
import { checkoutFormSchema } from "@/lib/validators/course.validation";
import { startCourseCheckout } from "@/lib/apiServices/checkoutService";

export async function createCourseCheckout(
  courseId: string,
  input: unknown,
) {
  const parsedInput = checkoutFormSchema.parse(input);
  if (!courseId.trim()) {
    throw new Error("Course id is required.");
  }

  const token = (await cookies()).get("token")?.value;
  if (!token) {
    throw new Error("Please sign in before checkout.");
  }

  return startCourseCheckout(courseId, parsedInput);
}
