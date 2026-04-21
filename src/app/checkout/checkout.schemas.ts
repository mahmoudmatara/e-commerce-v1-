import * as zod from "zod";

export const checkoutSchema = zod.z.object({
  city: zod.string().min(3, "City name is too short").max(50),
  details: zod.string().min(10, "Please provide more address details"),
  phone: zod.string().regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
});