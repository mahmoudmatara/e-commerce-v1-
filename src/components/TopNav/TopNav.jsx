"use client";
import React from "react";
import { BiUser } from "react-icons/bi";
import {
  FaTruck,
  FaGift,
  FaUserPlus,
  FaPhoneAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { FaRegEnvelope } from "react-icons/fa6";
import Link from "next/link";
import { useSession } from "next-auth/react";
import useLogout from "@/hooks/logOutBtn";

export default function TopNav() {
  const { data, status } = useSession();
  const user = data?.user;
  const stateUser = status;
  const logout = useLogout();

  return (
    <div className="hidden lg:block text-sm border-b border-gray-100 font-sans bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-10">
          <div className="flex items-center gap-6 text-gray-500">
            <span className="flex items-center gap-2">
              <FaTruck className="text-primary-600 text-sm" />
              <span className="text-sm font-medium tracking-tight">
                Free Shipping on Orders 500 EGP
              </span>
            </span>
            <span className="flex items-center gap-2">
              <FaGift className="text-primary-600 text-[12px]" />
              <span className="text-sm font-medium tracking-tight">
                New Arrivals Daily
              </span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-gray-500">
              <Link
                href="tel:+18001234567"
                className="flex items-center gap-1.5 hover:text-primary-600 transition-colors"
              >
                <FaPhoneAlt className="text-[12px]" />
                <span className="text-sm font-medium">+1 (800) 123-4567</span>
              </Link>
              <Link
                href="mailto:support@freshcart.com"
                className="flex items-center gap-1.5 hover:text-primary-600 transition-colors"
              >
                <FaRegEnvelope size={12} />
                <span className="text-sm font-medium">
                  support@freshcart.com
                </span>
              </Link>
            </div>

            <span className="w-px h-4 bg-gray-200"></span>
            <div className="flex items-center gap-4">
              {stateUser === "authenticated" ? (
                <>
                  <button
                    className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors"
                    href="/profile"
                  >
                    <FaUserPlus className="text-sm" />
                    <span className="text-sm font-medium">{user.name}</span>
                  </button>
                  <button
                    onClick={() => logout()}
                    className="flex items-center gap-1.5 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <FaSignOutAlt size={15} />
                    <span className="text-sm font-medium">Sign Out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors"
                    href="/login"
                  >
                    <BiUser size={15} />
                    <span className="text-sm font-medium">Sign In</span>
                  </Link>
                  <Link
                    className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors"
                    href="/register"
                  >
                    <FaUserPlus className="text-sm" />
                    <span className="text-sm font-medium">Sign Up</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
