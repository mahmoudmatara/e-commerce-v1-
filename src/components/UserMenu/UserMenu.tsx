"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  FaRegCircleUser,
  FaUser,
  FaBoxOpen,
  FaHeart,
  FaAddressBook,
  FaGear,
  FaRightFromBracket,
} from "react-icons/fa6";
import logoutbtn from "@/hooks/logOutBtn";
import { useSession } from "next-auth/react";

export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useSession();
  const user = data?.user;
  const logout = logoutbtn();
  return (
    <div className="hidden lg:block relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
      >
        <FaRegCircleUser
          className={`text-2xl ${
            isOpen ? "text-primary-600" : "text-gray-500"
          } group-hover:text-primary-600 transition-colors`}
        />
      </button>
      <div
        className={`absolute right-0 top-full mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl transition-all duration-200 origin-top-right z-50
        ${
          isOpen
            ? "opacity-100 scale-100 visible"
            : "opacity-0 scale-95 invisible"
        }`}
      >
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
              <FaRegCircleUser size={24} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">
                {user?.name || "Guest User"}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {user?.email || "No email provided"}
              </p>
            </div>
          </div>
        </div>

        <div className="py-2" onClick={() => setIsOpen(false)}>
          <Link
            href="/profile"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <FaUser className="text-gray-400" /> My Profile
          </Link>
          <Link
            href="/allorders"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <FaBoxOpen className="text-gray-400" /> My Orders
          </Link>
          <Link
            href="/wishlist"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <FaHeart className="text-gray-400" /> My Wishlist
          </Link>
          <Link
            href="/profile/addresses"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <FaAddressBook className="text-gray-400" /> Addresses
          </Link>
          <Link
            href="/profile/settings"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <FaGear className="text-gray-400" /> Settings
          </Link>
        </div>

        <div className="border-t border-gray-100 py-2">
          <button
            onClick={() => {
              setIsOpen(false);
              logout();
            }}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left"
          >
            <FaRightFromBracket /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
