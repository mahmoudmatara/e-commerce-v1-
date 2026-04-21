"use client";
import React, { useState } from "react";
import {
  FaBox,
  FaStar,
  FaTruck,
  FaCheck,
  FaShieldHalved,
  FaArrowRotateLeft,
  FaTruckFast,
} from "react-icons/fa6";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductTabs({ product, relatedProducts }: any) {
  const [activeTab, setActiveTab] = useState("details");

  const tabs = [
    { id: "details", label: "Product Details", icon: <FaBox /> },
    {
      id: "reviews",
      label: `Reviews (${product?.reviews?.length || 0})`,
      icon: <FaStar />,
    },
    { id: "shipping", label: "Shipping & Returns", icon: <FaTruck /> },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="mt-12">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 bg-gray-50/50">
          <div className="flex overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center cursor-pointer gap-2 px-8 py-5 font-bold transition-all duration-300 
                  ${
                    activeTab === tab.id
                      ? "text-green-600 border-b-2 border-green-600 bg-white"
                      : "text-gray-500 hover:text-green-500 hover:bg-white/50"
                  }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-8">
          {activeTab === "details" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  About this Product
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product?.description || "No description available."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-green-500 rounded-full"></span>
                    Product Information
                  </h4>
                  <ul className="space-y-4">
                    <li className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Category</span>
                      <span className="text-gray-900 font-semibold">
                        {product?.category?.name}
                      </span>
                    </li>
                    <li className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Brand</span>
                      <span className="text-gray-900 font-semibold">
                        {product?.brand?.name}
                      </span>
                    </li>
                    <li className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Subcategory</span>
                      <span className="text-gray-900 font-semibold">
                        {product?.subcategory?.[0]?.name || "General"}
                      </span>
                    </li>
                    <li className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Items Sold</span>
                      <span className="text-gray-900 font-semibold">
                        {product?.sold || "General"} {" sold"}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-green-500 rounded-full"></span>
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {[
                      "Premium Quality Product",
                      "100% Authentic Guarantee",
                      "Fast & Secure Packaging",
                      "Quality Tested",
                    ].map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center text-gray-700 font-medium"
                      >
                        <div className="bg-green-100 p-1 rounded-full mr-3 text-green-600">
                          <FaCheck size={10} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="animate-in fade-in duration-500">
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <div className="text-center md:border-r md:border-gray-200 md:pr-8">
                    <div className="text-6xl font-black text-gray-900 mb-2">
                      {product?.ratingsAverage || 0}
                    </div>
                    <div className="flex justify-center text-yellow-400 mb-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <FaStar
                          key={s}
                          className={
                            product?.ratingsAverage >= s
                              ? "fill-current"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      Based on {product?.reviews?.length || 0} reviews
                    </p>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const count =
                        product?.reviews?.filter(
                          (r: any) => Math.round(r.rating) === star
                        ).length || 0;
                      const percentage = product?.reviews?.length
                        ? (count / product.reviews.length) * 100
                        : 0;

                      return (
                        <div key={star} className="flex items-center gap-4">
                          <span className="text-sm font-bold text-gray-600 w-12">
                            {star} Star
                          </span>
                          <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-400 rounded-full transition-all duration-500 ease-out"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-500 font-medium w-10 text-right">
                            {Math.round(percentage)}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {product?.reviews?.length > 0 ? (
                    <div className="grid gap-6">
                      {product.reviews.map((rev: any, idx: number) => (
                        <div
                          key={idx}
                          className="bg-white p-5 rounded-xl border border-gray-50 shadow-sm"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h5 className="font-bold text-gray-900">
                                {rev.user?.name || "Verified Customer"}
                              </h5>
                              <div className="flex text-yellow-400 text-xs mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    className={
                                      i < rev.rating
                                        ? "fill-current"
                                        : "text-gray-200"
                                    }
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-xs text-gray-400 font-medium">
                              {formatDate(rev.updatedAt)}
                            </span>
                          </div>
                          <p className="text-gray-600 leading-relaxed text-sm italic">
                            "{rev.review}"
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="inline-flex items-center justify-center w-16 h-16 mb-4">
                        <FaStar className="text-gray-300 text-5xl" />
                      </div>
                      <p className="text-gray-500 font-medium">
                        Customer reviews will be displayed here.
                      </p>
                      <button className="mt-4 text-[#16a367] hover:text-green-700 font-bold transition-all text-md cursor-pointer">
                        Write a Review
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {activeTab === "shipping" && (
            <div className="animate-in fade-in duration-500">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200/50">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="h-12 w-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                        <FaTruckFast size={22} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        Shipping Information
                      </h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Free shipping on orders over 500 EGP",
                        "Standard delivery: 3-5 business days",
                        "Express delivery available (1-2 business days)",
                        "Track your order in real-time",
                      ].map((text, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-gray-700 font-medium"
                        >
                          <FaCheck className="text-blue-600 mt-1 shrink-0" />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-linear-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200/50">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="h-12 w-12 bg-green-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
                        <FaArrowRotateLeft size={22} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        Returns & Refunds
                      </h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "30-day hassle-free returns",
                        "Full refund or exchange available",
                        "Free return shipping on defective items",
                        "Easy online return process",
                      ].map((text, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-gray-700 font-medium"
                        >
                          <FaCheck className="text-green-600 mt-1 shrink-0" />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5 border border-gray-200/60">
                  <div className="h-16 w-16 bg-white text-gray-700 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <FaShieldHalved size={28} />
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-bold text-gray-900 mb-1 text-lg">
                      Buyer Protection Guarantee
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Get a full refund if your order doesn't arrive or isn't as
                      described. We ensure your shopping experience is safe and
                      secure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
