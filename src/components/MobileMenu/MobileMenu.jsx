"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaRegHeart,
  FaShoppingCart,
  FaHeadset,
} from "react-icons/fa";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const toggleMenu = () => setIsOpen(!isOpen);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <>
      <button
        onClick={toggleMenu}
        className="lg:hidden ml-1 w-10 h-10 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-colors"
      >
        <FaBars />
      </button>

      <div
        className={`fixed inset-0 bg-black/50 z-50 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleMenu}
      />

      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-60 transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
          <img
            alt="FreshCart"
            className="h-8 w-auto"
            src="https://freshcart.codescandy.com/assets/images/logo/freshcart-logo.svg"
          />
          <button
            onClick={toggleMenu}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <FaTimes className="text-gray-600" />
          </button>
        </div>

        <form className="p-4 border-b border-gray-100" onSubmit={handleSearchSubmit}>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 text-sm"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-green-600 text-white flex items-center justify-center"
            >
              <FaSearch size={14} />
            </button>
          </div>
        </form>

        <nav className="p-4 text-gray-700">
          <div className="space-y-1">
            {["Home", "Products", "Categories", "Brands"].map((item) => (
              <Link
                key={item}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:text-green-600 hover:bg-green-50 transition-colors"
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </nav>

        <div className="mx-4 border-t border-gray-100"></div>

        <div className="p-4 space-y-1">
          <Link
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-green-50 transition-colors"
            href="/wishlist"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                <FaRegHeart />
              </div>
              <span className="font-medium">Wishlist</span>
            </div>
          </Link>
          <Link
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-green-50 transition-colors"
            href="/cart"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                <FaShoppingCart />
              </div>
              <span className="font-medium">Cart</span>
            </div>
          </Link>
        </div>

        <div className="p-4 grid grid-cols-2 gap-3">
          <Link
            className="flex items-center justify-center px-4 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
            href="/login"
          >
            Sign In
          </Link>
          <Link
            className="flex items-center justify-center px-4 py-3 rounded-xl border-2 border-green-600 text-green-600 font-semibold hover:bg-green-50 transition-colors"
            href="/register"
          >
            Sign Up
          </Link>
        </div>

        <Link
          className="mx-4 mb-8 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 hover:bg-green-50 transition-colors"
          href="/contact"
        >
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <FaHeadset size={20} />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-700">
              Need Help?
            </div>
            <div className="text-sm text-green-600">Contact Support</div>
          </div>
        </Link>
      </div>
    </>
  );
}
