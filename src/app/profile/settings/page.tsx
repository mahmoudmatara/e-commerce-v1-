"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import {
  FaLocationDot,
  FaChevronRight,
  FaGear,
  FaEnvelope,
  FaCircleUser,
  FaPhone,
  FaRightFromBracket,
  FaSpinner,
} from "react-icons/fa6";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import useLogout from "@/hooks/logOutBtn";
import { updateProfileAction } from "../profile.actions";
import { updateProfileSchema } from "./settings.schemas";

type UpdateProfileType = zod.infer<typeof updateProfileSchema>;

export default function AccountSettingsPage() {
  const { data, update } = useSession();
  const user = data?.user;
  const logout = useLogout();

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<UpdateProfileType>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        phone: (user as any).phone || "",
      });
    }
  }, [user, reset]);

  async function onSubmit(formData: UpdateProfileType) {
    const res = await updateProfileAction(formData);
    if (res?.message === "success" || res?.user) {
      toast.success("Profile updated successfully");
      await update({
        ...data,
        user: { ...data?.user, name: formData.name, email: formData.email },
      });
    } else {
      toast.error(res?.message || "Failed to update profile");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-12">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link
              className="hover:text-white transition-colors duration-200"
              href="/"
            >
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">Settings</span>
          </nav>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <FaGear className="text-3xl" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Settings
              </h1>
              <p className="text-white/80 mt-1">Manage your account details</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <aside className="w-full lg:w-72 shrink-0">
            <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">My Account</h2>
              </div>
              <ul className="p-2">
                <li>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-600 hover:bg-gray-50"
                    href="/profile"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gray-100 text-gray-500">
                      <FaLocationDot className="text-sm" />
                    </div>
                    <span className="font-medium flex-1">My Addresses</span>
                    <FaChevronRight className="text-xs text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-green-50 text-green-700"
                    href="/profile/settings"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-green-500 text-white">
                      <FaGear className="text-sm" />
                    </div>
                    <span className="font-medium flex-1">Settings</span>
                    <FaChevronRight className="text-xs text-green-500" />
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Account Information
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel htmlFor="name" className="font-medium">
                        Name
                      </FieldLabel>
                      <div className="relative">
                        <FaCircleUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                        <Input
                          {...field}
                          id="name"
                          className={cn(
                            "h-12 pl-12",
                            fieldState.invalid && "border-red-500"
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
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel htmlFor="email" className="font-medium">
                        Email
                      </FieldLabel>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                        <Input
                          {...field}
                          id="email"
                          type="email"
                          className={cn(
                            "h-12 pl-12",
                            fieldState.invalid && "border-red-500"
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
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel htmlFor="phone" className="font-medium">
                        Phone
                      </FieldLabel>
                      <div className="relative">
                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                        <Input
                          {...field}
                          id="phone"
                          placeholder="01xxxxxxxxx"
                          className={cn(
                            "h-12 pl-12",
                            fieldState.invalid && "border-red-500"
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <FaSpinner className="animate-spin" />
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={() => logout()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-colors"
                >
                  <FaRightFromBracket /> Sign Out
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
