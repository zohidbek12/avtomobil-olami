import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[0-9+()\-\s]+$/),
  message: z.string().trim().max(1000).default(""),
  carTitle: z.string().trim().max(120).optional(),
  trap: z.string().max(200).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
