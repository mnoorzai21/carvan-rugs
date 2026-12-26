import { z } from "zod";
import {
  RUG_AGES,
  RUG_COLORS,
  RUG_DYES,
  RUG_MATERIALS,
  RUG_SIZES,
  RUG_STYLES,
} from "@/lib/options";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep it under ${max} characters.`)
    .transform((value) => (value === "" ? null : value));

export const rugSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Please enter a name (at least 2 characters).")
    .max(120, "Keep the name under 120 characters."),
  sku: optionalText(40),
  rug_style: z.enum(RUG_STYLES, { message: "Please choose a style." }),
  size_label: z.enum(RUG_SIZES, { message: "Please choose a size." }),
  age: z.enum(RUG_AGES, { message: "Please choose an age." }),
  material: z.enum(RUG_MATERIALS, { message: "Please choose a material." }),
  dyes: z.enum(RUG_DYES, { message: "Please choose the dyes." }),
  colors: z.array(z.enum(RUG_COLORS)).max(4, "Choose up to 4 colors."),
  price: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || (!Number.isNaN(Number(value)) && Number(value) >= 0),
      "Enter a valid price, or leave it empty.",
    )
    .transform((value) => (value === "" ? null : Number(value))),
  description: optionalText(2000),
});

export type RugFormValues = {
  title: string;
  sku: string;
  rug_style: string;
  size_label: string;
  age: string;
  material: string;
  dyes: string;
  colors: string[];
  price: string;
  description: string;
};

export type RugFormState = {
  message?: string;
  errors?: Partial<Record<keyof RugFormValues, string[]>>;
  values?: RugFormValues;
};