import { z } from "zod";

export const courseSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  price: z.coerce.number().finite().nonnegative(),
  thumbnail: z.string().nullable().optional(),
  mentor: z.object({
    id: z.string(),
    name: z.string(),
    image: z.string().nullable().optional(),
  }),
});

export const coursesResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    courses: z.array(courseSchema),
    pagination: z.object({
      total: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});

export const courseResponseSchema = z.object({
  success: z.literal(true),
  data: courseSchema,
});

export const checkoutFormSchema = z.strictObject({
  phone: z.string().trim().min(7).max(30),
  address: z.string().trim().min(3).max(200),
  city: z.string().trim().min(2).max(100),
  postcode: z.string().trim().min(2).max(20),
  country: z.string().trim().min(2).max(100).default("Bangladesh"),
});

export const checkoutResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    bookingId: z.string(),
    transactionId: z.string(),
    gatewayPageUrl: z.string().url(),
  }),
});

export const courseOrderResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    id: z.string(),
    status: z.enum(["pending", "paid", "approved", "completed", "cancelled"]),
    amount: z.coerce.number().finite().nonnegative(),
    course: z.object({
      id: z.string(),
      title: z.string(),
      category: z.string(),
    }),
  }),
});

export type Course = z.infer<typeof courseSchema>;
export type CheckoutFormInput = z.input<typeof checkoutFormSchema>;
export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;
