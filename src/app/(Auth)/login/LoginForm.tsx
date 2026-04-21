"use client";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { FaEnvelope, FaLock, FaSpinner } from "react-icons/fa6";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./login.schemas";
import * as zod from "zod";
import { LoginAction } from "./login.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { signIn } from "next-auth/react";

export type LoginType = zod.infer<typeof loginSchema>;

export default function LoginForm() {
  const navigate = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginType) {
    const respo = await signIn("credentials", {
      redirect: false,
      ...data,
    });
    if (respo?.ok) {
      toast.success("Logged in successfully ❤️", {
        duration: 3000,
        position: "top-center",
      });
      setTimeout(() => {
        navigate.push("/");
      }, 3000);
    } else {
      toast.error("Invalid email or password 🔴", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Controller
        name="email"
        control={control}
        rules={{ required: "Email is required" }}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor="email" className="font-medium text-md">
              Email Address
            </FieldLabel>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
              <Input
                {...field}
                type="email"
                id="email"
                autoComplete="email"
                placeholder="Enter your email"
                className={cn(
                  "h-11 pl-12 placeholder:text-[15px] border-gray-200 focus-visible:ring-primary-600 focus-visible:ring-1", // ضفنا pl-12 هنا
                  fieldState.invalid &&
                    "border-red-500 focus-visible:ring-red-500"
                )}
              />
            </div>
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
          return (
            <Field>
              <FieldLabel htmlFor="password" className="font-medium text-md">
                Password
              </FieldLabel>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                <Input
                  {...field}
                  type="password"
                  id="password"
                  placeholder="Enter your Password"
                  className={cn(
                    "h-11 pl-12 focus-visible:ring-primary-600 focus-visible:ring-1 placeholder:text-[15px]",
                    fieldState.invalid &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                  autoComplete="new-password"
                />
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

      <div className="flex items-center gap-2">
        <Checkbox
          id="terms"
          className="cursor-pointer border-gray-300 data-[state=checked]:bg-primary-600"
        />
        <label
          htmlFor="terms"
          className="text-sm  text-gray-600 leading-none cursor-pointer"
        >
          Keep me signed in
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting} // تعطيل الزرار أثناء الإرسال
        className={cn(
          "w-full cursor-pointer bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 active:scale-[0.98]",
          isSubmitting && "opacity-70 cursor-not-allowed" // شكل الزرار وهو معطل
        )}
      >
        {isSubmitting ? (
          <>
            <FaSpinner className="animate-spin" size={18} />
            Signing In...
          </>
        ) : (
          "Sign In"
        )}
      </button>
    </form>
  );
}
