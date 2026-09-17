"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import {
  Receipt,
  ArrowLeft,
  Home,
  Info,
  MapPin,
  Phone,
  Wallet,
  CreditCard,
  Check,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Package,
  Building2,
  Loader2,
} from "lucide-react";
import { IoShieldHalf } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { checkoutSchema } from "../checkout.schemas";
import { useParams, useRouter } from "next/navigation";
import { ckeckOutAction, ckeckOutActionVisa } from "../checkout.actions";
import { CartContext } from "@/context/Context";
import { displayUserCart } from "@/app/cart/cart.actions";
import { CartData } from "@/api/types";

type CheckoutType = zod.infer<typeof checkoutSchema>;
export default function CheckoutPage() {
  const [dataOfCart, setdataOfCart] = useState<CartData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id }: { id: string } = useParams();
  const { countCart, setcountCart } = useContext(CartContext);
  const navigate = useRouter();
  const [paymentMethod, setPaymentMethod] = React.useState<"cash" | "online">(
    "cash"
  );
  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm<CheckoutType>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: "",
      details: "",
      phone: "",
    },
  });

  async function dataCart() {
    try {
      setIsLoading(true);
      const response = await displayUserCart();
      if (response && response.data) {
        setdataOfCart(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    dataCart();
  }, []);

  async function onSubmit(formData: CheckoutType) {
    try {
      console.log("formDataaaaa", formData);
      if (paymentMethod === "cash") {
        const respo = await ckeckOutAction(id, formData);
        setcountCart(0);
        console.log(respo);
        toast.success("Order placed successfully! 📦", {
          description: "Your order is on its way. You will pay on delivery.",
          position: "top-center",
        });
        setTimeout(() => {
          navigate.push("/allorders");
        }, 1500);
      } else {
        const respo = await ckeckOutActionVisa(id, undefined, formData);
        // console.log(respo);
        setcountCart(0);
        toast.success(respo.message || "Order placed successfully!", {
          position: "top-center",
        });
        setTimeout(() => {
          window.location.href = respo.session.url;
        }, 1500);
      }
    } catch (error) {
      toast.error("Something went wrong, please try again 🔴");
    }
  }

  const SummarySkeleton = () => (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4 animate-pulse">
      <div className="bg-gray-200 px-6 py-4 h-20" />
      <div className="p-5 space-y-6">
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gray-200 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>

        <hr className="border-gray-100" />

        <div className="space-y-3">
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 rounded w-20" />
            <div className="h-4 bg-gray-200 rounded w-16" />
          </div>
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 rounded w-24" />
            <div className="h-4 bg-gray-200 rounded w-12" />
          </div>
          <div className="flex justify-between pt-2">
            <div className="h-6 bg-gray-200 rounded w-16" />
            <div className="h-6 bg-gray-200 rounded w-24" />
          </div>
        </div>
        <div className="w-full h-14 bg-gray-200 rounded-xl mt-6" />
      </div>
    </div>
  );
  return (
    <div className="bg-linear-to-b from-gray-50 to-white min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary transition">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link href="/cart" className="hover:text-primary transition">
              Cart
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-linear-to-br from-green-600 to-green-700 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-green-600/20">
                  <Receipt size={24} />
                </span>
                Complete Your Order
              </h1>
              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>
            <Link
              href="/cart"
              className="text-green-600 hover:text-green-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-green-50 transition-all"
            >
              <ArrowLeft size={18} /> Back to Cart
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Home size={20} /> Shipping Address
                  </h2>
                  <p className="text-green-100 text-sm mt-1">
                    Where should we deliver your order?
                  </p>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Info size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-green-800 font-medium">
                        Delivery Information
                      </p>
                      <p className="text-xs text-green-600 mt-0.5">
                        Please ensure your address is accurate for smooth
                        delivery
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        City *
                      </label>
                      <Controller
                        name="city"
                        control={control}
                        render={({ field }) => (
                          <div className="relative">
                            <Building2
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                              size={18}
                            />
                            <Input
                              {...field}
                              className={cn(
                                "pl-12 h-12",
                                errors.city &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                              placeholder="e.g. Cairo, Alexandria, Giza"
                            />
                          </div>
                        )}
                      />
                      {errors.city && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.city.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Street Address *
                      </label>
                      <Controller
                        name="details"
                        control={control}
                        render={({ field }) => (
                          <div className="relative">
                            <MapPin
                              className="absolute left-4 top-4 text-gray-400"
                              size={18}
                            />
                            <Textarea
                              {...field}
                              className={cn(
                                "pl-12 min-h-25",
                                errors.details &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                              placeholder="Street name, building number, floor..."
                            />
                          </div>
                        )}
                      />
                      {errors.details && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.details.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field }) => (
                          <div className="relative">
                            <Phone
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                              size={18}
                            />
                            <Input
                              {...field}
                              type="tel"
                              className={cn(
                                "pl-12 h-12",
                                errors.phone &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                              placeholder="01xxxxxxxxx"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                              Egyptian only
                            </span>
                          </div>
                        )}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm py-6">
                <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Wallet size={20} /> Payment Method
                  </h2>
                  <p className="text-green-100 text-sm mt-1">
                    Choose how you'd like to pay
                  </p>
                </div>
                <div className="p-6 space-y-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={cn(
                      "w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group cursor-pointer",
                      paymentMethod === "cash"
                        ? "border-green-600 bg-green-50/50"
                        : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
                    )}
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center transition-all",
                        paymentMethod === "cash"
                          ? "bg-green-600 text-white shadow-lg shadow-green-200"
                          : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
                      )}
                    >
                      <Receipt size={24} />
                    </div>

                    <div className="flex-1 text-left">
                      <h3
                        className={cn(
                          "font-bold transition-colors",
                          paymentMethod === "cash"
                            ? "text-green-700"
                            : "text-gray-900"
                        )}
                      >
                        Cash on Delivery
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        Pay when your order arrives at your doorstep
                      </p>
                    </div>

                    <div
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center transition-all border-2",
                        paymentMethod === "cash"
                          ? "border-green-600 bg-green-600 text-white"
                          : "border-gray-200 bg-white"
                      )}
                    >
                      {paymentMethod === "cash" && (
                        <Check size={16} strokeWidth={3} />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("online")}
                    className={cn(
                      "w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group cursor-pointer",
                      paymentMethod === "online"
                        ? "border-green-600 bg-green-50/50"
                        : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
                    )}
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center transition-all",
                        paymentMethod === "online"
                          ? "bg-green-600 text-white shadow-lg shadow-green-200"
                          : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
                      )}
                    >
                      <CreditCard size={24} />
                    </div>

                    <div className="flex-1 text-left">
                      <h3
                        className={cn(
                          "font-bold transition-colors",
                          paymentMethod === "online"
                            ? "text-green-700"
                            : "text-gray-900"
                        )}
                      >
                        Pay Online
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        Secure payment with Credit/Debit Card via Stripe
                      </p>

                      <div className="flex items-center gap-2 mt-2 opacity-80">
                        <img
                          alt="Visa"
                          className="h-5"
                          src="https://img.icons8.com/color/48/visa.png"
                        />
                        <img
                          alt="Mastercard"
                          className="h-5"
                          src="https://img.icons8.com/color/48/mastercard.png"
                        />
                        <img
                          alt="Amex"
                          className="h-5"
                          src="https://img.icons8.com/color/48/amex.png"
                        />
                      </div>
                    </div>

                    <div
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center transition-all border-2",
                        paymentMethod === "online"
                          ? "border-green-600 bg-green-600 text-white"
                          : "border-gray-200 bg-white"
                      )}
                    >
                      {paymentMethod === "online" && (
                        <Check size={16} strokeWidth={3} />
                      )}
                    </div>
                  </button>
                </div>
                <div className="flex items-center gap-3 bg-linear-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 p-6">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-800">
                      Secure & Encrypted
                    </p>
                    <p className="text-xs text-green-600 mt-0.5">
                      Your payment info is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              {isLoading ? (
                <SummarySkeleton />
              ) : (
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4 min-h-125 flex flex-col">
                  <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                      <ShoppingBag size={20} /> Order Summary
                    </h2>
                    <p className="text-green-100 text-sm mt-1">
                      {dataOfCart?.products?.length || 0} items
                    </p>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    {dataOfCart?.products && dataOfCart.products.length > 0 ? (
                      <>
                        <div
                          className={cn(
                            "space-y-4 mb-6 transition-all duration-300 pr-1",
                            dataOfCart.products.length > 2 &&
                              "max-h-62.5 overflow-y-auto"
                          )}
                        >
                          {dataOfCart.products.map((item) => (
                            <div
                              key={item._id}
                              className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-transparent hover:border-green-100 transition-all"
                            >
                              <div className="w-14 h-14 bg-white border rounded-lg shrink-0 overflow-hidden">
                                <img
                                  src={item.product.imageCover}
                                  alt={item.product.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0 text-sm">
                                <p className="font-medium text-gray-900 truncate">
                                  {item.product.title}
                                </p>
                                <p className="text-gray-500">
                                  {item.count} × {item.price} EGP
                                </p>
                              </div>
                              <p className="font-bold text-gray-900">
                                {item.count * item.price}
                              </p>
                            </div>
                          ))}
                        </div>

                        <hr className="my-4 border-gray-100" />

                        <div className="space-y-3 mt-auto">
                          <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span className="font-medium text-gray-900">
                              {dataOfCart.totalCartPrice} EGP
                            </span>
                          </div>
                          <div className="flex justify-between text-gray-600">
                            <span className="flex items-center gap-2">
                              <Truck size={16} /> Shipping
                            </span>
                            <span className="text-green-600 font-bold">
                              FREE
                            </span>
                          </div>
                          <hr className="border-gray-100" />
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-gray-900">
                              Total
                            </span>
                            <div className="text-right">
                              <span className="text-2xl font-bold text-green-600">
                                {dataOfCart.totalCartPrice}
                              </span>
                              <span className="text-sm text-gray-500 ml-1">
                                EGP
                              </span>
                            </div>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full mt-6 h-14 text-lg font-bold cursor-pointer rounded-xl shadow-lg bg-green-600 hover:bg-green-700 transition-all active:scale-95 shadow-green-600/20"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2
                                className="mr-2 animate-spin cursor-not-allowed disabled"
                                size={20}
                              />
                              <span>Processing...</span>
                            </>
                          ) : (
                            <span className="flex items-center justify-center gap-2">
                              {paymentMethod === "online" ? (
                                <>
                                  <IoShieldHalf size={20} />
                                  <span>Proceed to payment</span>
                                </>
                              ) : (
                                <>
                                  <Package size={20} />
                                  <span>Place Order</span>
                                </>
                              )}
                            </span>
                          )}
                        </Button>
                      </>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-10">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                          <ShoppingBag size={40} className="text-gray-300" />
                        </div>
                        <div>
                          <p className="text-lg font-bold text-gray-900">
                            Your cart is empty
                          </p>
                          <p className="text-sm text-gray-500 mt-1 px-4">
                            Looks like you haven't added any items to your cart
                            yet.
                          </p>
                        </div>
                        <Link
                          href="/"
                          className="text-green-600 font-semibold hover:underline flex items-center gap-2"
                        >
                          Continue Shopping{" "}
                          <ArrowLeft size={16} className="rotate-180" />
                        </Link>
                      </div>
                    )}

                    <div className="flex items-center justify-around mt-auto pt-6 border-t border-gray-100 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                      <div className="flex items-center gap-1">
                        <ShieldCheck size={14} className="text-green-500" />{" "}
                        Secure
                      </div>
                      <div className="flex items-center gap-1">
                        <Truck size={14} className="text-green-500" /> Fast
                      </div>
                      <div className="flex items-center gap-1">
                        <ArrowLeft size={14} className="text-orange-500" />{" "}
                        Returns
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
