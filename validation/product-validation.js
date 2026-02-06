import { z } from "zod"

export const createProductSchema = z.object({
    name: z.string().min(2, "Medicine name is required"),
  category: z.string().min(2, "Category is required"),
  title: z.string().min(2, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
  images: z
    .array(z.string())
    .max(3, "Maximum 3 images allowed")
    .optional(),
})