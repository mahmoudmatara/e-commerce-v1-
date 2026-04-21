"use client";
import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

export default function CountQuantity({ productDetails }) {
  const [count, setCount] = useState(1);

  const unitPrice =
    productDetails?.priceAfterDiscount || productDetails?.price || 0;

  const totalPrice = unitPrice * count;

  const handleIncrease = () => {
    if (count < productDetails?.quantity) {
      setCount((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (count > 1) {
      setCount((prev) => prev - 1);
    }
  };

  return (
    <>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={handleDecrease}
              disabled={count <= 1}
              className="px-4 py-3 cursor-pointer text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <FaMinus />
            </button>

            <span className="w-12 text-center font-bold">{count}</span>

            <button
              onClick={handleIncrease}
              disabled={count >= productDetails?.quantity}
              className="px-4 py-3 cursor-pointer text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <FaPlus />
            </button>
          </div>
          <span className="text-sm text-gray-500">
            {productDetails?.quantity} available
          </span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium">Total Price:</span>
          <span className="text-2xl font-bold text-primary-600">
            {totalPrice.toLocaleString()}.00 EGP
          </span>
        </div>
      </div>
    </>
  );
}
