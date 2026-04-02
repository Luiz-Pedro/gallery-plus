import { z } from "zod";

export const photoNewFormSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).max(255, { message: "Title must be at most 255 characters" }),
  file: z.instanceof(FileList).refine((files) => files.length > 0, { message: "File is required" }),
  albumsIds: z.array(z.string().uuid()).optional(),
});

export type PhotoNewFormSchema = z.infer<typeof photoNewFormSchema>;