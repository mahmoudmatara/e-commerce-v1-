import * as zod from "zod";



export  const loginSchema = zod
  .object({
    email: zod
      .string("*Please enter your email")
      .email("Invalid email address")
      .min(1, "Email is required"),

    password: zod
      .string("*Please enter your password")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one symbol"),

   
  })
 