"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { TbTruckDelivery } from "react-icons/tb";
import {
  FaBox,
  FaBagShopping,
  FaClock,
  FaHashtag,
  FaMoneyBill,
  FaCalendarDays,
  FaLocationDot,
  FaChevronDown,
  FaReceipt,
  FaPhone,
  FaSpinner,
} from "react-icons/fa6";
import { getAllOrdersUser } from "@/api/services/routemisr.services";
import { UserOrder } from "./../../api/types";
import { HiCreditCard } from "react-icons/hi2";

export default function OrdersPage() {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { data: session } = useSession();
  const userId = session?.user?.id as string;

  async function fetchOrders() {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getAllOrdersUser(userId);
      setOrders(data);
      console.log("Orders received:", data);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (userId) {
      fetchOrders();
    }
  }, [userId]);

  const toggleDetails = (id: string) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-green-600 mb-4 mx-auto" />
          <p className="text-gray-500 font-medium animate-pulse flex flex-col">
            <span>Loading your Orders...</span>
            <span>Just a moment</span>
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary-600 transition">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/25">
              <FaBox className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Track and manage your {orders.length} orders
              </p>
            </div>
          </div>
          <Link
            className="self-start sm:self-auto text-green-600 hover:text-green-700 font-medium flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-green-50 transition-all text-sm"
            href="/"
          >
            <FaBagShopping className="text-xs" /> Continue Shopping
          </Link>
        </div>
      </div>
      <div className="space-y-6">
        {orders.map((order) => {
          const isExpanded = expandedOrderId === order._id;
          return (
            <div key={order._id} className="space-y-4">
              <div
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? "border-blue-200 shadow-lg shadow-blue-100/50"
                    : "border-gray-100 shadow-sm"
                }`}
              >
                <div className="p-5 sm:p-6">
                  <div className="flex gap-5">
                    <div className="relative shrink-0">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 p-2.5 overflow-hidden">
                        <img
                          alt="product"
                          className="w-full h-full object-contain"
                          src={order.cartItems[0]?.product.imageCover}
                        />
                      </div>
                      {order.cartItems.length > 1 && (
                        <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                          +{order.cartItems.length - 1}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-2 ${
                              order.isPaid
                                ? "bg-blue-100 text-blue-600"
                                : "bg-amber-100 text-amber-600"
                            }`}
                          >
                            {order.isDelivered ? (
                              <FaBox className="text-xs" />
                            ) : order.isPaid ? (
                              <TbTruckDelivery size={17} className="text-xs" />
                            ) : (
                              <FaClock className="text-xs" />
                            )}

                            <span className="text-xs font-semibold">
                              {order.isDelivered
                                ? "Delivered"
                                : order.isPaid
                                ? "On the way"
                                : "Processing"}
                            </span>
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                            <FaHashtag className="text-xs text-gray-400" />{" "}
                            {order.id}
                          </h3>
                        </div>

                        {order.paymentMethodType === "cash" ? (
                          <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100">
                            <FaMoneyBill className="text-gray-600 text-lg" />
                          </div>
                        ) : (
                          <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-purple-100">
                            <HiCreditCard className="text-purple-700 text-lg" />
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1.5">
                          <FaCalendarDays className="text-xs text-gray-400" />
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" }
                          )}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="flex items-center gap-1.5">
                          <FaBox className="text-xs text-gray-400" />{" "}
                          {order.cartItems.length} items
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="flex items-center gap-1.5">
                          <FaLocationDot className="text-xs text-gray-400" />{" "}
                          {order.shippingAddress.city}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">
                            {order.totalOrderPrice.toLocaleString()}
                          </span>
                          <span className="text-sm font-medium text-gray-400 ml-1">
                            EGP
                          </span>
                        </div>
                        <button
                          onClick={() => toggleDetails(order._id)}
                          className={`flex items-center gap-2 px-4 cursor-pointer py-2.5 rounded-xl text-sm font-semibold transition-all ${
                            isExpanded
                              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {isExpanded ? "Hide" : "Details"}
                          <FaChevronDown
                            className={`text-xs transition-transform duration-300 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50/50">
                    <div className="p-5 sm:p-6">
                      <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-lg bg-green-100 flex items-center justify-center">
                          <FaReceipt className="text-xs text-green-600" />
                        </div>
                        Order Items
                      </h4>

                      <div className="space-y-3">
                        {order.cartItems.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100"
                          >
                            <div className="w-16 h-16 rounded-xl bg-gray-50 p-2 shrink-0">
                              <img
                                alt={item.product.title}
                                className="w-full h-full object-contain"
                                src={item.product.imageCover}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 truncate">
                                {item.product.title}
                              </p>
                              <p className="text-sm text-gray-500 mt-1">
                                <span className="font-medium text-gray-700">
                                  {item.count}
                                </span>{" "}
                                × {item.price} EGP
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-lg font-bold text-gray-900">
                                {item.price * item.count}
                              </p>
                              <p className="text-xs text-gray-400">EGP</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 grid sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-xl border border-gray-100">
                        <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
                            <FaLocationDot className="text-xs text-blue-600" />
                          </div>
                          Delivery Address
                        </h4>
                        <div className="space-y-2">
                          <p className="font-medium text-gray-900 capitalize">
                            {order.shippingAddress.city}
                          </p>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {order.shippingAddress.details}
                          </p>
                          <p className="text-sm text-gray-600 flex items-center gap-2 pt-1">
                            <FaPhone className="text-xs text-gray-400" />{" "}
                            {order.shippingAddress.phone}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`p-4 rounded-xl border transition-colors duration-300 ${
                          order.isDelivered
                            ? "bg-green-50 border-green-100"
                            : order.isPaid
                            ? "bg-blue-50 border-blue-100"
                            : "bg-amber-50 border-amber-100"
                        }`}
                      >
                        <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                              order.isDelivered
                                ? "bg-green-500"
                                : order.isPaid
                                ? "bg-blue-500"
                                : "bg-amber-500"
                            }`}
                          >
                            {order.isDelivered ? (
                              <FaBox className="text-[10px] text-white" />
                            ) : order.isPaid ? (
                              <TbTruckDelivery
                                size={14}
                                className="text-white"
                              />
                            ) : (
                              <FaClock className="text-[10px] text-white" />
                            )}
                          </div>
                          Order Summary
                        </h4>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span className="font-medium uppercase">
                              {order.totalOrderPrice.toLocaleString()} EGP
                            </span>
                          </div>

                          <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span
                              className={`font-medium ${
                                order.isDelivered ? "text-green-600" : ""
                              }`}
                            >
                              Free
                            </span>
                          </div>

                          <hr
                            className={`my-2 ${
                              order.isDelivered
                                ? "border-green-200"
                                : order.isPaid
                                ? "border-blue-200"
                                : "border-amber-200"
                            }`}
                          />

                          <div className="flex justify-between pt-1">
                            <span className="font-semibold text-gray-900">
                              Total
                            </span>
                            <span className="font-bold text-lg text-gray-900">
                              {order.totalOrderPrice.toLocaleString()} EGP
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
