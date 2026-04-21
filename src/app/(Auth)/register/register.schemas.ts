import * as zod from "zod";



export  const registerSchema = zod
  .object({
    name: zod
      .string("*Please enter your name")
      .nonempty("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(15, "Name cannot exceed 20 characters"),

    email: zod
      .string("*Please enter your email")
      .email("Invalid email address")
      .min(1, "Email is required"),

    phone: zod
      .string("*Please enter your phone number")
      .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),

    password: zod
      .string("*Please enter your password")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one symbol"),

    rePassword: zod
      .string("*Please confirm your password")
      .min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Password don't match",
    path: ["rePassword"],
  });