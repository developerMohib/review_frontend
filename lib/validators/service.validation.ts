import { z } from "zod";

export const serviceQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),
  category: z.string().trim().min(1).max(80).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  sortBy: z.enum(["createdAt", "title", "price"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const mentorServiceFormSchema = z.strictObject({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(1).max(10_000),
  category: z.string().trim().min(1).max(80),
  price: z
    .string()
    .trim()
    .regex(/^\d{1,8}(?:\.\d{1,2})?$/)
    .refine((value) => Number(value) > 0, "Price must be greater than zero"),
});

const slotDateTimeSchema = z.string().datetime({ offset: true });

export const mentorSlotFormSchema = z
  .strictObject({
    startTime: slotDateTimeSchema,
    endTime: slotDateTimeSchema,
  })
  .refine((slot) => new Date(slot.endTime) > new Date(slot.startTime), {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export const updateMentorSlotSchema = z
  .strictObject({
    startTime: slotDateTimeSchema.optional(),
    endTime: slotDateTimeSchema.optional(),
    isBooked: z.boolean().optional(),
  })
  .refine((slot) => Object.values(slot).some((value) => value !== undefined), {
    message: "Provide at least one field to update",
  });

const mentorSchema = z.object({
  id: z.string(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    avatar: z.string().nullable().optional(),
  }),
});

export const slotSchema = z.object({
  id: z.string(),
  serviceId: z.string(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  isBooked: z.boolean(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const serviceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  price: z.coerce.number().finite(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
  mentor: mentorSchema,
  slots: z.array(slotSchema).optional(),
});

export const servicesResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    services: z.array(serviceSchema),
    pagination: z.object({
      total: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});

export const myServicesResponseSchema = z.object({
  success: z.literal(true),
  data: z.array(serviceSchema),
});

export const serviceResponseSchema = z.object({
  success: z.literal(true),
  data: serviceSchema,
});

export const slotsResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    slots: z.array(slotSchema),
    pagination: z.object({
      total: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      totalPages: z.number().int().nonnegative(),
    }),
  }),
});

export const slotResponseSchema = z.object({
  success: z.literal(true),
  data: slotSchema,
});

export type ServiceQuery = z.infer<typeof serviceQuerySchema>;
export type MentorServiceInput = z.infer<typeof mentorServiceFormSchema>;
export type MentorSlotInput = z.infer<typeof mentorSlotFormSchema>;
export type MentorSlotUpdate = z.infer<typeof updateMentorSlotSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Slot = z.infer<typeof slotSchema>;
