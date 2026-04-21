import Link from "next/link";
import React from "react";
import { ProductCardProps } from "@/api/types";
import {
  FaRegEye,
  FaStar,
  FaStarHalfAlt,
  FaPlus,
  FaRegStar,
} from "react-icons/fa";
import { FaHeart, FaRegHeart, FaRotate } from "react-icons/fa6";
import WishlistButton from "@/components/HeartBtn/HeartBtn";
import AddCart from "../AddCart/AddCart";

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      id="product-card"
      className="max-w-sm bg-white border border-gray-200 rounded-lg overflow-hidden hover:-translate-y-1 duration-300 transition-all hover:shadow-lg"
    >
      <div className="relative">
        <img
          className="w-full h-60 object-contain bg-white"
          alt={product.slug}
          src={product.imageCover}
        />

        {product.priceAfterDiscount && (
          <div className="absolute top-3 left-3">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -
              {Math.round(
                ((product.price - product.priceAfterDiscount) / product.price) *
                  100
              )}
              %
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <WishlistButton
            productId={product._id}
            className="bg-white cursor-pointer h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm"
            activeIcon={<FaHeart size={17} />}
            passiveIcon={<FaRegHeart size={17} />}
          />{" "}
          <button
            className="bg-white cursor-pointer h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-green-600 shadow-sm transition"
            title="Compare"
          >
            <FaRotate size={17} />
          </button>
          <Link
            href={`/product/${product._id}`}
            className="bg-white cursor-pointer h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 shadow-sm transition"
            title="Quick view"
          >
            <FaRegEye size={17} />
          </Link>
        </div>
      </div>

      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">
          {product.category.name}
        </div>

        <h3
          className="font-medium mb-1 cursor-pointer"
          title="Relaxed Fit Knitted Joggers Lilac"
        >
          <Link
            className="line-clamp-2 text-gray-800 hover:text-green-600 transition"
            href={`/product/${product._id}`}
          >
            {product.title}
          </Link>
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400 mr-2 space-x-0.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const rating = product.ratingsAverage || 0;

              if (rating >= star) {
                return <FaStar key={star} />;
              } else if (rating >= star - 0.5) {
                return <FaStarHalfAlt key={star} />;
              } else {
                return <FaRegStar key={star} className="text-yellow-400" />;
              }
            })}
          </div>

          <span className="text-xs text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2 justify-center items-center">
            {product.priceAfterDiscount ? (
              <>
                <span className="text-lg font-bold text-green-600">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-800">
                {product.price} EGP
              </span>
            )}
          </div>
          <AddCart
            productId={product._id}
            className="h-10 w-10 rounded-full cursor-pointer flex items-center justify-center transition bg-green-600 text-white hover:bg-green-700 shadow-md active:scale-95"
            title={<FaPlus size={16} />}
          />
        </div>
      </div>
    </div>
  );
}
