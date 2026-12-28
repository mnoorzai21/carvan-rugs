import { z } from "zod";

export const inquirySchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
    email: z
      .string()
      .trim()
      .max(200, "Email is too long.")
      .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email."),
    phone: z.string().trim().max(40, "Phone number is too long."),
    message: z
      .string()
      .trim()
      .min(1, "Please write a message.")
      .max(2000, "Please keep your message under 2000 characters."),
    itemId: z.union([z.literal(""), z.uuid()]),
  })
  .refine((d) => d.email !== "" || d.phone !== "", {
    message: "Please add an email or a phone number so we can reply.",
    path: ["email"],
  });

export type InquiryValues = z.input<typeof inquirySchema>;