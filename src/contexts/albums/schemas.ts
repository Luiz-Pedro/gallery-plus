import { z } from "zod";

export const albumNewFormSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).max(255, { message: "Title must be at most 255 characters" }),
  photosIds: z.array(z.string().uuid()).optional(),
});

export type AlbumNewFormSchema = z.infer<typeof albumNewFormSchema>;