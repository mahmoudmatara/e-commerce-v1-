"use client";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { FaSpinner, FaUserPlus } from "react-icons/fa6";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "./register.schemas";
import * as zod from "zod";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { RegisterAction } from "./register.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export type RegisterType = zod.infer<typeof registerSchema>;

export default function RegisterForm() {
  const navigate = useRouter();
  const {
    handleSubmit,
    control,
    watch,
    formState: { isSubmitting },
  } = useForm<RegisterType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  async function onSubmit(data: RegisterType) {
    const RegisterSuccess = await RegisterAction(data);
    console.log(data);
    console.log("RegisterSuccessssssss", RegisterSuccess); //true or false
    if (RegisterSuccess) {
      toast.success("Your Registered Successfullly ❤️", {
        duration: 3000,
        position: "top-center",
      });
      setTimeout(() => {
        navigate.push("/login");
      }, 3000);
    } else {
      toast.error("We can't Register Now , pls try agin 🔴", {
        duration: 3000,
        position: "top-center",
      });
    }
  }
  const getPasswordStrength = (password: string) => {
    if (!password) return { width: "0%", color: "bg-gray-200", label: "" };

    let strength = 0;
    if (password.length >= 8) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;

    if (strength <= 40)
      return { width: "30%", color: "bg-red-500", label: "Weak" };
    if (strength <= 80)
      return { width: "60%", color: "bg-yellow-500", label: "Medium" };
    return { width: "100%", color: "bg-green-500", label: "Strong" };
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Controller
        name="name"
        control={control}
        rules={{ required: "Name is required" }}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="name" className="font-medium text-md">
              Name*
            </FieldLabel>
            <Input
              {...field}
              id="name"
              placeholder="Ali"
              type="text"
              className={cn(
                "h-11 border-gray-200 focus-visible:ring-primary-600 focus-visible:ring-1",
                fieldState.invalid &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
            />
            {fieldState.error && (
              <p className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </p>
            )}
          </Field>
        )}
      />

      <Controller
        name="email"
        control={control}
        rules={{ required: "Email is required" }}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="email" className="font-medium text-md">
              Email*
            </FieldLabel>
            <Input
              {...field}
              type="email"
              id="email"
              autoComplete="email"
              placeholder="ali@example.com"
              className={cn(
                "h-11 border-gray-200 focus-visible:ring-primary-600 focus-visible:ring-1",
                fieldState.invalid &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
            />
            {fieldState.error && (
              <p className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </p>
            )}
          </Field>
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => {
          const strength = getPasswordStrength(field.value);

          return (
            <Field>
              <FieldLabel htmlFor="password" className="font-medium text-md">
                Password*
              </FieldLabel>
              <Input
                {...field}
                type="password"
                id="password"
                placeholder="Create a Strong Password"
                className="h-11 focus-visible:ring-primary-600 focus-visible:ring-1"
                autoComplete="new-password"
              />
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strength.color}`}
                    style={{ width: strength.width }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500">
                    Must be at least 8 characters with letters, numbers &
                    symbols
                  </p>
                  <span
                    className={`text-[10px] font-bold ${strength.color.replace(
                      "bg-",
                      "text-"
                    )}`}
                  >
                    {strength.label}
                  </span>
                </div>
              </div>

              {fieldState.error && (
                <p className="text-sm text-red-500 mt-1">
                  {fieldState.error.message}
                </p>
              )}
            </Field>
          );
        }}
      />
      <Controller
        name="rePassword"
        control={control}
        rules={{
          required: "Password is required",
          minLength: { value: 8, message: "Min 8 characters" },
        }}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="repassword" className="font-medium text-md">
              Confirm Password*
            </FieldLabel>
            <Input
              {...field}
              type="password"
              id="repassword"
              placeholder="Confirm Your Password"
              autoComplete="new-password"
              className="h-11 focus-visible:ring-primary-600 focus-visible:ring-1"
            />
            {fieldState.error && (
              <p className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </p>
            )}
          </Field>
        )}
      />

      <Controller
        name="phone"
        control={control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="phone" className="font-medium text-md">
              Phone Number*
            </FieldLabel>
            <Input
              {...field}
              type="tel"
              id="phone"
              placeholder="+1 234 567 8900"
              className={cn(
                "h-11 focus-visible:ring-primary-600 focus-visible:ring-1",
                fieldState.invalid &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
            />
            {fieldState.error && (
              <p className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </p>
            )}
          </Field>
        )}
      />

      <div className="flex items-center gap-2">
        <Checkbox
          id="terms"
          className="cursor-pointer border-gray-300 data-[state=checked]:bg-primary-600"
        />
        <label
          htmlFor="terms"
          className="text-sm  text-gray-600 leading-none cursor-pointer"
        >
          I agree to the{" "}
          <Link href="/terms" className="text-primary-600 hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/policy" className="text-primary-600 hover:underline">
            Privacy Policy
          </Link>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting} // تعطيل الزرار وقت الكول
        className={cn(
          "w-full cursor-pointer bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 active:scale-[0.98]",
          isSubmitting && "opacity-70 cursor-not-allowed"
        )}
      >
        {isSubmitting ? (
          <>
            <FaSpinner className="animate-spin" size={18} />
            Creating Account...
          </>
        ) : (
          <>
            <FaUserPlus />
            Create My Account
          </>
        )}
      </button>
    </form>
  );
}
