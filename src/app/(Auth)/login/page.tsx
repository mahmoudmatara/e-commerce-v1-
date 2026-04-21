"use client";
import React, { useState } from "react";
import {
  FaTruck,
  FaShieldHalved,
  FaClock,
  FaGoogle,
  FaFacebook,
  FaLock,
  FaUsers,
  FaStar,
} from "react-icons/fa6";
import Link from "next/link";
import LoginForm from "./LoginForm";

export default function LoginSection() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container py-16 mx-auto px-4" id="login-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        <div className="hidden lg:block">
          <div className="text-center space-y-6">
            <img
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
              alt="Fresh vegetables shopping cart"
              src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png"
            />
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">
                FreshCart - Your One-Stop Shop for Fresh Products
              </h2>
              <p className="text-lg text-gray-600">
                Join thousands of happy customers who trust FreshCart for their
                daily grocery needs
              </p>

              <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <FaTruck className="text-primary-600 text-lg" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaShieldHalved className="text-primary-600 text-lg" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaClock className="text-primary-600 text-lg" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-50">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-primary-600">
                  Fresh<span className="text-gray-800">Cart</span>
                </span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Welcome Back!
              </h1>
              <p className="text-gray-600">
                Sign in to continue your fresh shopping experience
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 group"
              >
                <FaGoogle className="text-red-500 text-lg" />
                <span className="font-medium text-gray-700">
                  Continue with Google
                </span>
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
              >
                <FaFacebook className="text-blue-600 text-lg" />
                <span className="font-medium text-gray-700">
                  Continue with Facebook
                </span>
              </button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium tracking-wider uppercase text-md">
                  Or continue with email
                </span>
              </div>
            </div>

            <LoginForm />

            <div className="text-center mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-600">
                New to FreshCart?
                <Link
                  className="text-primary-600 hover:text-primary-700 ms-2 font-bold"
                  href="/register"
                >
                  Create an account
                </Link>
              </p>
            </div>

            <div className="flex items-center justify-center space-x-6 mt-6 text-[11px] text-gray-400 font-medium">
              <div className="flex items-center gap-1">
                <FaLock className="text-[10px]" /> SSL Secured
              </div>
              <div className="flex items-center gap-1">
                <FaUsers /> 50K+ Users
              </div>
              <div className="flex items-center gap-1">
                <FaStar className="text-yellow-400" /> 4.9 Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
