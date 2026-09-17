"use client";
import Link from "next/link";
import {
  FaRegHeart,
  FaArrowRight,
  FaTrash,
  FaCartPlus,
  FaHeart,
} from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { deleteUsertWishList, displayUserWishList } from "./wishlist.action";
import { toast } from "sonner";
import { addProductCart } from "@/app/cart/cart.actions";
import { FaSpinner } from "react-icons/fa6";
import { CartContext } from "@/context/Context";
import { HiMiniShoppingCart } from "react-icons/hi2";

interface Product {
  _id: string;
  title: string;
  price: number;
  priceAfterDiscount: number;
  imageCover: string;
  category?: {
    name: string;
  };
}

export default function Wishlist() {
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { countWishList, setcountWishList, setcountCart, countCart, setWishListIds } =
    useContext(CartContext);

  async function getWishlist() {
    try {
      const res = await displayUserWishList();
      if (res.status === "success") {
        setWishlistProducts(res.data);
      }
    } catch (error) {
      toast.error("Failed to fetch wishlist");
    } finally {
      setIsLoading(false);
    }
  }
  console.log(wishlistProducts);

  async function handleDelete(id: string) {
    try {
      const res = await deleteUsertWishList(id);
      if (res.status === "success") {
        setWishlistProducts((prev) => prev.filter((item) => item._id !== id));
        setcountWishList(countWishList - 1);
        setWishListIds((prev) => prev.filter((wid) => wid !== id));
        toast.success("Removed from wishlist");
      }
    } catch (error) {
      toast.error("Error removing item");
    }
  }
  async function handleAddToCart(id: string) {
    try {
      const res = await addProductCart(id);
      if (res.status === "success") {
        setcountCart(countCart + 1);
        toast.success(res.message || "Product added to cart! 🛒", {
          position: "top-center",
          duration: 2000,
        });
      } else {
        toast.error(res.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("Failed to add product to cart");
      console.error(error);
    }
  }

  useEffect(() => {
    getWishlist();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-green-600 mb-4 mx-auto" />
          <p className="text-gray-500 font-medium animate-pulse">
            Loading wishlist...
          </p>
        </div>
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-sm mx-auto text-center">
            <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6 text-gray-400">
              <FaRegHeart size={35} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Browse products and save your favorites here.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors w-full"
            >
              Browse Products <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Wishlist</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <FaHeart className="text-red-500 text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-500 text-sm">
                {wishlistProducts.length} items saved
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-2 text-center">Actions</div>
          </div>

          <div className="divide-y divide-gray-100">
            {wishlistProducts.map((product) => (
              <div
                key={product._id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors"
              >
                <div className="md:col-span-6 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
                    <Link
                      href={`/product/${product._id}`}
                      className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0 block"
                    >
                      <img
                        src={product.imageCover}
                        alt={product.title}
                        className="w-full h-full object-contain p-2"
                      />
                    </Link>
                  </div>
                  <div className="min-w-0">
                    <Link href={`/product/${product._id}`}>
                      <h3 className="font-medium text-gray-900 line-clamp-2 hover:text-green-600 transition-colors cursor-pointer">
                        {product.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-400 mt-1">
                      {product.category?.name}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col md:items-center justify-center gap-1">
                  <span className="md:hidden text-sm text-gray-500">
                    Price:
                  </span>

                  <div className="flex flex-col md:items-center gap-0.5">
                    {product.priceAfterDiscount ? (
                      <>
                        <span className="font-bold text-black-600 text-md">
                          {product.priceAfterDiscount.toLocaleString()} EGP
                        </span>
                        <span className="text-sm text-gray-400 line-through decoration-black-400/50">
                          {product.price.toLocaleString()} EGP
                        </span>
                      </>
                    ) : (
                      <span className="font-bold text-gray-900 text-md">
                        {product.price.toLocaleString()} EGP
                      </span>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2 flex md:justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    <HiMiniShoppingCart /> In Cart
                  </span>
                </div>

                <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                  <button
                    onClick={() => handleAddToCart(product._id)}
                    className="flex text-sm items-center gap-2 cursor-pointer md:flex-none px-3.5 p-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
                  >
                    <FaCartPlus /> Add To Cart
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="p-3 cursor-pointer rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
