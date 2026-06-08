import {z} from "zod"

export const registerSchema = z.object({
    storeName: z
    .string()
    .min(3, "Store name must be at least 3 characters"),

    slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug can only contain lowercase letters, numbers and hyphens"
    ),

  email: z.email(),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
})

export type RegisterInput = z.infer<typeof registerSchema>;