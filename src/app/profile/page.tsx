"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import {
  FaUser,
  FaLocationDot,
  FaChevronRight,
  FaGear,
  FaPlus,
  FaXmark,
  FaTag,
  FaPhone,
  FaCity,
  FaSpinner,
  FaTrashCan,
} from "react-icons/fa6";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  addAdressCart,
  deleteAdressCart,
  displayUserAdresses,
} from "./profile.actions";
import { toast } from "sonner";

// تعريف الواجهة لتطابق بيانات API RouteMisr
export interface Address {
  _id?: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

export default function AccountAddressesPage() {
  const [open, setOpen] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: { name: "", details: "", phone: "", city: "" },
  });

  // --- 1. جلب العناوين عند تحميل الصفحة ---
  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const response = await displayUserAdresses();
      if (response.status === "success") {
        setAddresses(response.data);
      }
    } catch (error) {
      toast.error("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  // --- 2. إضافة عنوان جديد ---
  const onSubmit = async (data: Address) => {
    try {
      const response = await addAdressCart(data);
      if (response.status === "success") {
        toast.success("Address added successfully");
        await fetchAddresses(); // تحديث القائمة
        reset();
        setOpen(false);
      } else {
        toast.error(response.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Error adding address");
    }
  };

  // --- 3. حذف عنوان ---
  const handleDelete = async (id: string) => {
    const isConfirmed = confirm(
      "Are you sure you want to delete this address?"
    );
    if (!isConfirmed) return;

    try {
      const response = await deleteAdressCart(id);
      if (response.status === "success") {
        toast.success("Address deleted successfully");
        setAddresses((prev) => prev.filter((addr) => addr._id !== id));
      } else {
        toast.error(response.message || "Failed to delete");
      }
    } catch (error) {
      toast.error("Error deleting address");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header Section */}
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
            <span className="text-white font-medium">My Account</span>
          </nav>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <FaUser className="text-3xl" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                My Account
              </h1>
              <p className="text-white/80 mt-1">
                Manage your addresses and account settings
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">My Account</h2>
              </div>
              <ul className="p-2">
                <li>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-green-50 text-green-700"
                    href="/profile/addresses"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-green-500 text-white">
                      <FaLocationDot className="text-sm" />
                    </div>
                    <span className="font-medium flex-1">My Addresses</span>
                    <FaChevronRight className="text-xs text-green-500" />
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-gray-600 hover:bg-gray-50"
                    href="/profile/setting"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gray-100 text-gray-500">
                      <FaGear className="text-sm" />
                    </div>
                    <span className="font-medium flex-1">Settings</span>
                    <FaChevronRight className="text-xs text-gray-400" />
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <Dialog open={open} onOpenChange={setOpen}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    My Addresses
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Manage your saved delivery addresses
                  </p>
                </div>
                <DialogTrigger asChild>
                  <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-600/25">
                    <FaPlus className="text-sm" /> Add Address
                  </button>
                </DialogTrigger>
              </div>

              {loading ? (
                <div className="flex justify-center p-20">
                  <FaSpinner className="animate-spin text-3xl text-green-600" />
                </div>
              ) : addresses.length === 0 ? (
                <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                    <FaLocationDot className="text-3xl text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    No Addresses Yet
                  </h3>
                  <DialogTrigger asChild>
                    <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold">
                      <FaPlus /> Add Your First Address
                    </button>
                  </DialogTrigger>
                </div>
              ) : (
                <div className="space-y-4">
                  {addresses.map((item) => (
                    <div
                      key={item._id}
                      className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-4 transition-all hover:shadow-md"
                    >
                      <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                        <FaLocationDot className="text-green-600 text-lg" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-900 truncate pr-4">
                          {item.name}
                        </h4>
                        <p className="text-gray-500 text-sm mb-3">
                          {item.details}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1.5">
                            <FaPhone className="text-xs text-gray-400" />{" "}
                            {item.phone}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FaCity className="text-xs text-gray-400" />{" "}
                            {item.city}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDelete(item._id!)}
                          className="w-9 h-9 rounded-lg bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors flex items-center justify-center"
                        >
                          <FaTrashCan className="text-sm" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Address Modal Form */}
              <DialogContent className="sm:max-w-lg rounded-3xl p-6 sm:p-8 bg-white border-none [&>button]:hidden">
                <div className="flex items-center justify-between mb-6">
                  <DialogTitle className="text-xl font-bold text-gray-900">
                    Add New Address
                  </DialogTitle>
                  <DialogClose asChild>
                    <button className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center">
                      <FaXmark />
                    </button>
                  </DialogClose>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <Controller
                    name="name"
                    control={control}
                    rules={{ required: "Label is required" }}
                    render={({ field, fieldState }) => (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Address Label (e.g. Home)
                        </label>
                        <div className="relative">
                          <FaTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                          <Input
                            {...field}
                            placeholder="Home, Work, etc."
                            className={cn(
                              "h-12 pl-12 rounded-xl",
                              fieldState.invalid && "border-red-500"
                            )}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <Controller
                    name="details"
                    control={control}
                    rules={{ required: "Address details are required" }}
                    render={({ field, fieldState }) => (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Details
                        </label>
                        <div className="relative">
                          <FaLocationDot className="absolute left-4 top-4 text-gray-400 z-10" />
                          <Textarea
                            {...field}
                            placeholder="Street, Building, Apartment..."
                            className={cn(
                              "pl-12 rounded-xl resize-none",
                              fieldState.invalid && "border-red-500"
                            )}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Controller
                      name="phone"
                      control={control}
                      rules={{ required: "Phone is required" }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                            <Input
                              {...field}
                              placeholder="01xxxxxxxxx"
                              className={cn(
                                "pl-12 rounded-xl",
                                fieldState.invalid && "border-red-500"
                              )}
                            />
                          </div>
                        </div>
                      )}
                    />
                    <Controller
                      name="city"
                      control={control}
                      rules={{ required: "City is required" }}
                      render={({ field, fieldState }) => (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            City
                          </label>
                          <div className="relative">
                            <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                            <Input
                              {...field}
                              placeholder="Cairo, Giza..."
                              className={cn(
                                "pl-12 rounded-xl",
                                fieldState.invalid && "border-red-500"
                              )}
                            />
                          </div>
                        </div>
                      )}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <DialogClose asChild>
                      <button
                        type="button"
                        className="flex-1 h-12 rounded-xl bg-gray-100 font-semibold"
                      >
                        Cancel
                      </button>
                    </DialogClose>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 h-12 rounded-xl bg-green-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <FaSpinner className="animate-spin" />
                      ) : (
                        "Add Address"
                      )}
                    </button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </main>
        </div>
      </div>
    </div>
  );
}
