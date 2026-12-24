import { z } from "zod";

export const userRoleSchema = z.enum(["student", "mentor", "admin"]);

export const adminUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: userRoleSchema,
  isActive: z.boolean(),
  createdAt: z.string().datetime().optional(),
});

export const updateAdminUserSchema = z
  .strictObject({
    role: userRoleSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .refine((value) => Object.values(value).some((item) => item !== undefined), {
    message: "Choose a role or account status to update.",
  });

export const adminUsersResponseSchema = z.object({
  success: z.literal(true),
  data: z.array(adminUserSchema),
});

export const adminUserResponseSchema = z.object({
  success: z.literal(true),
  data: adminUserSchema,
});

export type AdminUser = z.infer<typeof adminUserSchema>;
export type UserRole = z.infer<typeof userRoleSchema>;
export type UpdateAdminUserInput = z.infer<typeof updateAdminUserSchema>;
