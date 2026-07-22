import { z } from "zod";

export const qrSchema = z.object({
  url: z
    .string()
    .url("Please enter a valid URL.")
    .refine(
      (value) =>
        value.startsWith("https://") ||
        value.startsWith("http://"),
      {
        message: "URL must start with http:// or https://",
      }
    ),
});

export type QRSchema = z.infer<typeof qrSchema>;