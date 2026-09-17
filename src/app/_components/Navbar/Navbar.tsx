"use client";
import React, { useContext, useEffect, useState } from "react";
import MobileMenu from "../../../components/MobileMenu/MobileMenu";
import {
  FaSearch,
  FaChevronDown,
  FaHeadset,
  FaRegHeart,
  FaShoppingCart,
} from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BiUser } from "react-icons/bi";
import { useSession } from "next-auth/react";
import useLogout from "@/hooks/logOutBtn";
import UserDropdown from "@/components/UserMenu/UserMenu";
import { CartContext } from "@/context/Context";
import { getAllCategores } from "@/api/services/routemisr.services";

export default function Navbar() {
  const [categoresData, setCategoresData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const { data: session, status } = useSession();
  const isLoading = status === "loading";
  const IsUserAuth = status === "authenticated";
  // const session = useSession();
  // const IsUserAuth = session.status === "authenticated";
  const HandlLogOut = useLogout();
  const { countCart, countWishList } = useContext(CartContext);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }

  // console.log(countCart);
  useEffect(() => {
    async function getCategories() {
      try {
        const data = await getAllCategores();
        setCategoresData(data || []);
      } catch (error) {
        console.error("Failed to load categories:", error);
        setCategoresData([]);
      }
    }
    getCategories();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm font-sans">
      <div className="bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-18 gap-4 lg:gap-8">
            <Link className="shrink-0" href="/">
              <img
                alt="FreshCart"
                className="h-6 lg:h-8 w-auto"
                src="https://freshcart.codescandy.com/assets/images/logo/freshcart-logo.svg"
              />
            </Link>

            <form
              className="hidden lg:flex flex-1 max-w-2xl"
              onSubmit={handleSearchSubmit}
            >
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center hover:bg-green-700 transition-colors"
                >
                  <FaSearch className="text-sm" />
                </button>
              </div>
            </form>

            <nav className="hidden xl:flex items-center gap-6">
              <Link
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                href="/"
              >
                Home
              </Link>
              <Link
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                href="/products"
              >
                Shop
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-1.5 text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
                  Categories
                  <FaChevronDown className="text-[10px] transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white border border-gray-100 rounded-xl shadow-xl py-2 min-w-50">
                    <Link
                      className="block px-4 py-2.5 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
                      href="/categories"
                    >
                      All Categories
                    </Link>
                    {categoresData?.slice(0, 7).map((category: any) => (
                      <Link
                        key={category._id}
                        className="block px-4 py-2.5 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
                        href={`/categories/${category._id}`}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                href="/brands"
              >
                Brands
              </Link>
            </nav>

            <div className="flex items-center gap-1 lg:gap-2">
              <Link
                className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
                href="/contact"
              >
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <FaHeadset className="text-green-600" />
                </div>
                <div className="text-xs">
                  <div className="text-gray-400">Support</div>
                  <div className="font-semibold text-gray-700">24/7 Help</div>
                </div>
              </Link>

              <Link
                className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
                title="Wishlist"
                href="/wishlist"
              >
                <FaRegHeart className="text-xl text-gray-500 group-hover:text-green-600 transition-colors" />
                {countWishList > 0 && (
                  <span className="absolute top-0.5 right-0.5 size-4.5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    {countWishList}
                  </span>
                )}
              </Link>

              <Link
                className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
                title="Cart"
                href="/cart"
              >
                <FaShoppingCart
                  size={22}
                  className="text-gray-500 group-hover:text-green-600 transition-colors"
                />
                {countCart > 0 && (
                  <span className="absolute top-0.5 right-0.5 size-4.5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    {countCart}
                  </span>
                )}
              </Link>

              {isLoading ? (
                <div className="w-24 h-10 bg-gray-100 animate-pulse rounded-full ml-2"></div>
              ) : IsUserAuth ? (
                <UserDropdown />
              ) : (
                <Link
                  className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors shadow-sm"
                  href="/login"
                >
                  <BiUser size={15} className="text-xs" /> Sign In
                </Link>
              )}
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
