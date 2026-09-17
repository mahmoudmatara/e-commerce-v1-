import * as zod from "zod";

export const updateProfileSchema = zod.z.object({
  name: zod.string().min(3, "Name is too short").max(50),
  email: zod.string().email("Invalid email address"),
  phone: zod
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
});
