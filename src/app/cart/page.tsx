"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import {
  FaCartShopping,
  FaCheck,
  FaMinus,
  FaPlus,
  FaTrash,
  FaBagShopping,
  FaTruck,
  FaTag,
  FaLock,
  FaShieldHalved,
  FaArrowRight,
  FaBoxOpen,
  FaSpinner,
} from "react-icons/fa6";
import {
  clearUsertCart,
  deleteUsertCart,
  displayUserCart,
  updateUsertCart,
} from "./cart.actions";
import { toast } from "sonner";
import { CartData } from "@/api/types";
import { CartContext } from "@/context/Context";

export default function Cart() {
  const [productsCart, setproductsCart] = useState<CartData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);
  const { countCart, setcountCart } = useContext(CartContext);
  const [cartId, setcartId] = useState("");




  async function dipslayCarts() {
    try {
      const res = await displayUserCart();
      if (res.status === "success") {
        setproductsCart(res.data);
        setcartId(res.cartId);
        // console.log("data of carts", res.data);
      }
    } catch (error) {
      toast.error("Failed to fetch cart");
    } finally {
      setIsLoading(false);
    }
  }

  async function updateCountCarts(
    id: string,
    countProduct: number,
    sign: string
  ) {
    setUpdatingItemId(id);
    try {
      const res = await updateUsertCart(id, countProduct);
      if (res.status === "success") {
        setproductsCart(res.data);
        if (sign === "+") {
          setcountCart(countCart + 1);
        } else {
          setcountCart(countCart - 1);
        }
        toast.success("Updated!");
      }
    } catch (error) {
      toast.error("Error updating");
    } finally {
      setUpdatingItemId(null);
    }
  }

  async function deleteCart(id: string, count: number) {
    setUpdatingItemId(id);
    try {
      const res = await deleteUsertCart(id);
      if (res.status === "success") {
        setproductsCart(res.data);
        setcountCart(countCart - count);
        toast.success("Deleted!");
      }
    } catch (error) {
      toast.error("Error updating");
    } finally {
      setUpdatingItemId(null);
    }
  }

  async function clearAllCarts() {
    try {
      const res = await clearUsertCart();
      if (res.status === "success") {
        setproductsCart(res.data);
        toast.success("ClearAll...!");
        setcountCart(0);
      }
    } catch (error) {
      toast.error("Error updating");
    } finally {
      setUpdatingItemId(null);
    }
  }

  useEffect(() => {
    dipslayCarts();
  }, []);

  const freeShippingThreshold = 500;
  const subtotal = productsCart?.totalCartPrice ?? 0;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal
  );
  const progressPercent = (subtotal / freeShippingThreshold) * 100;

  const popularCategories = [
    { name: "Electronics", href: "/categories" },
    { name: "Fashion", href: "/categories" },
    { name: "Home", href: "/" },
    { name: "Beauty", href: "/categories" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-green-600 mb-4 mx-auto" />
          <p className="text-gray-500 font-medium animate-pulse flex flex-col">
            <span>Loading your cart...</span>
            <span>Just a moment</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {productsCart && productsCart.products.length > 0 ? (
        <div className="bg-gray-50 min-h-screen py-8">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">Shopping Cart</span>
              </nav>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <span className="bg-linear-to-r from-green-600 to-green-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                      <FaCartShopping />
                    </span>
                    Shopping Cart
                  </h1>
                  <p className="text-gray-500 mt-2">
                    You have{" "}
                    <span className="font-semibold text-green-600">
                      {productsCart?.products.length} items
                    </span>{" "}
                    in your cart
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {productsCart?.products.map((item) => {
                    const isUpdating = updatingItemId === item.product.id;
                    return (
                      <div
                        key={item.product.id}
                        className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300"
                      >
                        {isUpdating && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/50 backdrop-blur-[2px] rounded-2xl transition-all">
                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border border-gray-100">
                              <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-sm font-bold text-gray-700">
                                Updating...
                              </span>
                            </div>
                          </div>
                        )}

                        <div
                          className={`p-4 sm:p-5 transition-all duration-300 ${
                            isUpdating ? "opacity-50 pointer-events-none" : ""
                          }`}
                        >
                          <div className="flex gap-4 sm:gap-6">
                            <Link
                              href={`/product/${item.product.id}`}
                              className="relative shrink-0 group"
                            >
                              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-linear-to-br from-gray-50 via-white to-gray-100 p-3 border border-gray-100 overflow-hidden">
                                <img
                                  src={item.product.imageCover}
                                  alt={item.product.title}
                                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>
                              <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                                <FaCheck size={10} /> In Stock
                              </div>
                            </Link>

                            <div className="flex-1 min-w-0 flex flex-col">
                              <div className="mb-3">
                                <Link
                                  href={`/product/${item.product.id}`}
                                  className="group/title"
                                >
                                  <h3 className="font-semibold text-gray-900 group-hover/title:text-green-600 transition-colors leading-relaxed text-base sm:text-lg">
                                    {item.product.title}
                                  </h3>
                                </Link>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="inline-block px-2.5 py-1 bg-linear-to-br from-blue-50 to-emerald-50 text-green-700 text-xs font-medium rounded-full">
                                    {item.product.category.name}
                                  </span>
                                  <span className="text-xs text-gray-400">
                                    •
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    SKU:{" "}
                                    {item.product._id.slice(-6).toUpperCase()}
                                  </span>
                                </div>
                              </div>

                              <div className="mb-4">
                                <div className="flex items-baseline gap-2">
                                  <span className="text-green-600 font-bold text-lg">
                                    {item.price} EGP
                                  </span>
                                  <span className="text-xs text-gray-400">
                                    per unit
                                  </span>
                                </div>
                              </div>

                              <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center">
                                  <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                                    <button
                                      className="h-8 w-8 rounded-lg cursor-pointer bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 transition-all"
                                      disabled={item.count <= 1 || isUpdating}
                                      onClick={() =>
                                        updateCountCarts(
                                          item.product.id,
                                          item.count - 1,
                                          "-"
                                        )
                                      }
                                    >
                                      <FaMinus className="text-xs" />
                                    </button>
                                    <span className="w-12 text-center font-bold text-gray-900">
                                      {item.count}
                                    </span>
                                    <button
                                      disabled={isUpdating}
                                      onClick={() =>
                                        updateCountCarts(
                                          item.product.id,
                                          item.count + 1,
                                          "+"
                                        )
                                      }
                                      className="h-8 w-8 cursor-pointer rounded-lg bg-green-600 shadow-sm flex items-center justify-center text-white hover:bg-green-700 transition-all disabled:bg-gray-400"
                                    >
                                      <FaPlus className="text-xs" />
                                    </button>
                                  </div>
                                </div>

                                <div className="flex items-center gap-4">
                                  <div className="text-right">
                                    <p className="text-xs text-gray-400 mb-0.5">
                                      Total
                                    </p>
                                    <p className="text-xl font-bold text-gray-900">
                                      {item.price * item.count}{" "}
                                      <span className="text-sm font-medium text-gray-400">
                                        EGP
                                      </span>
                                    </p>
                                  </div>
                                  <button
                                    onClick={() =>
                                      deleteCart(item.product.id, item.count)
                                    }
                                    disabled={isUpdating}
                                    className="h-10 w-10 cursor-pointer rounded-xl border border-red-200 flex justify-center items-center bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 disabled:opacity-50"
                                  >
                                    <FaTrash size={14} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                  <Link
                    href="/"
                    className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center gap-2"
                  >
                    <span>←</span> Continue Shopping
                  </Link>
                  <button
                    onClick={() => clearAllCarts()}
                    className="group cursor-pointer flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <FaTrash className="text-xs group-hover:scale-110 transition-transform" />
                    <span>Clear all items</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-24 shadow-sm">
                  <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <FaBagShopping /> Order Summary
                    </h2>
                    <p className="text-blue-100 text-sm mt-1">
                      {productsCart?.products.length} item in your cart
                    </p>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className="mb-5">
                      {subtotal >= freeShippingThreshold ? (
                        <div className="bg-linear-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-3 transition-all">
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                            <FaTruck className="text-green-600 text-lg" />
                          </div>
                          <div>
                            <p className="font-semibold text-green-700">
                              Free Shipping!
                            </p>
                            <p className="text-sm text-green-600">
                              You qualify for free delivery
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-linear-to-r from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-100">
                          <div className="flex items-center gap-2 mb-3">
                            <FaTruck className="text-orange-500" />
                            <span className="text-sm font-medium text-gray-700">
                              Add {remainingForFreeShipping} EGP for free
                              shipping
                            </span>
                          </div>
                          <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-linear-to-r from-orange-400 to-amber-400 rounded-full transition-all duration-700 ease-out"
                              style={{
                                width: `${Math.min(progressPercent, 100)}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium text-gray-900">
                          {subtotal} EGP
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span className="text-xl font-medium text-green-700">
                          {subtotal >= freeShippingThreshold
                            ? "free"
                            : "50 EGP"}
                        </span>
                      </div>
                      <div className="border-t border-dashed border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between items-baseline">
                          <span className="text-gray-900 font-semibold">
                            Total
                          </span>
                          <div className="text-right">
                            <span className="text-2xl font-bold text-gray-900">
                              {subtotal +
                                (subtotal >= freeShippingThreshold ? 0 : 50)}
                            </span>
                            <span className="text-sm text-gray-500 ml-1">
                              EGP
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-gray-300 rounded-xl cursor-pointer text-gray-600 hover:border-green-400 hover:text-green-600 hover:bg-blue-50/50 transition-all">
                      <FaTag />
                      <span className="text-sm font-medium">
                        Apply Promo Code
                      </span>
                    </button>

                    <Link
                      href={`/checkout/${cartId}`}
                      className="w-full bg-linear-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-green-600/20 active:scale-[0.98]"
                    >
                      <FaLock />
                      <span>Secure Checkout</span>
                    </Link>

                    <div className="flex items-center justify-center gap-4 py-2">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <FaShieldHalved className="text-green-500" />
                        <span>Secure Payment</span>
                      </div>
                      <div className="w-px h-4 bg-gray-200"></div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <FaTruck className="text-blue-500" size={15} />
                        <span>Fast Delivery</span>
                      </div>
                    </div>
                    <Link
                      href="/"
                      className="text-green-600 hover:text-green-700 font-medium text-sm justify-center flex items-center gap-2 py-3"
                    >
                      <span>←</span> Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
          <div className="max-w-md text-center">
            <div className="relative mb-8">
              <div className="w-32 h-32 rounded-full bg-linear-to-br from-gray-100 to-gray-50 flex items-center justify-center mx-auto">
                <FaBoxOpen className="text-5xl text-gray-300" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-100 rounded-full blur-md"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Looks like you haven't added anything to your cart yet.
              <br />
              Start exploring our products!
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-linear-to-r from-green-600 to-green-700 text-white py-3.5 px-8 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-lg shadow-green-600/20 active:scale-[0.98]"
            >
              <span>Start Shopping</span>
              <FaArrowRight className="text-sm" />
            </Link>

            <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-sm text-gray-400 mb-4">Popular Categories</p>
              <div className="flex flex-wrap justify-center gap-2">
                {popularCategories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className="px-4 py-2 bg-gray-50 hover:bg-green-50 hover:text-green-600 text-gray-600 rounded-full text-sm font-medium transition-colors border border-transparent hover:border-green-100"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
