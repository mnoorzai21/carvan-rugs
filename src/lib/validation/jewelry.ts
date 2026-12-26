import { z } from "zod";
import { JEWELRY_STONES, JEWELRY_TYPES } from "@/lib/options";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep it under ${max} characters.`)
    .transform((value) => (value === "" ? null : value));

const optionalNumber = (message: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) => value === "" || (!Number.isNaN(Number(value)) && Number(value) >= 0),
      message,
    )
    .transform((value) => (value === "" ? null : Number(value)));

export const jewelrySchema = z
  .object({
    jewelry_kind: z.enum(["piece", "loose_stone"], {
      message: "Please choose jewelry piece or loose stone.",
    }),
    title: z
      .string()
      .trim()
      .min(2, "Please enter a name (at least 2 characters).")
      .max(120, "Keep the name under 120 characters."),
    sku: optionalText(40),
    jewelry_type: z
      .union([z.enum(JEWELRY_TYPES), z.literal("")])
      .transform((value) => (value === "" ? null : value)),
    main_stone: z.enum(JEWELRY_STONES, { message: "Please choose the main stone." }),
    carat: optionalNumber("Enter a valid carat weight, or leave it empty."),
    weight_g: optionalNumber("Enter a valid weight in grams, or leave it empty."),
    size_or_length: optionalText(40),
    certificate_available: z.boolean(),
    price: optionalNumber("Enter a valid price, or leave it empty."),
    description: optionalText(2000),
  })
  .refine(
    (data) => data.jewelry_kind !== "piece" || data.jewelry_type !== null,
    { message: "Please choose the type of jewelry.", path: ["jewelry_type"] },
  );

export type JewelryFormValues = {
  jewelry_kind: string;
  title: string;
  sku: string;
  jewelry_type: string;
  main_stone: string;
  carat: string;
  weight_g: string;
  size_or_length: string;
  certificate_available: boolean;
  price: string;
  description: string;
};

export type JewelryFormState = {
  message?: string;
  errors?: Partial<Record<keyof JewelryFormValues, string[]>>;
  values?: JewelryFormValues;
};