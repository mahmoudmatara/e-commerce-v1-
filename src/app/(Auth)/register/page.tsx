import Link from "next/link";
import React from "react";
import { FaFacebook, FaGoogle, FaStar } from "react-icons/fa";
import { FaShieldHalved, FaTruckFast } from "react-icons/fa6";
import RegisterForm from "./RegisterForm";

export default function register() {
  return (
    <main className="py-10">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
        <div>
          <h1 className="text-4xl font-bold">
            Welcome to <span className="text-primary-600">FreshCart</span>
          </h1>
          <p className="text-xl mt-2 mb-4">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <ul className="*:flex *:items-start *:gap-4 space-y-6 my-8">
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-primary-600 rounded-full flex justify-center items-center">
                <FaStar size={21} />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Premium Quality</h2>
                <p className="text-gray-600">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </li>
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-primary-600 rounded-full flex justify-center items-center">
                <FaTruckFast size={22} />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Fast Delivery</h2>
                <p className="text-gray-600">
                  Same-day delivery available in most areas
                </p>
              </div>
            </li>
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-primary-600 rounded-full flex justify-center items-center">
                <FaShieldHalved />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Secure Shopping</h2>
                <p className="text-gray-600">
                  Your data and payments are completely secure
                </p>
              </div>
            </li>
          </ul>

          <div className="review bg-white shadow-sm p-4 rounded-md">
            <div className="author flex items-center gap-4 mb-4">
              <img
                alt="Sarah Johnson"
                className="size-12 rounded-full"
                src="/review-author.webp" 
              />
              <div>
                <h3>Sarah Johnson</h3>
                <div className="rating flex gap-1 text-yellow-300">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
            <blockquote>
              <p className="italic text-gray-600 font-medium">
                "FreshCart has transformed my shopping experience. The quality
                of the products is outstanding, and the delivery is always on
                time. Highly recommend!"
              </p>
            </blockquote>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg px-6 py-10">
          <h2 className="text-center text-3xl font-bold mb-2 text-gray-600">
            Create Your Account
          </h2>
          <p className="text-center">Start your fresh journey with us today</p>

          <div className="register-options flex gap-2 *:grow my-10">
            <button
              type="button"
              className="btn bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center py-2 rounded-md"
            >
              <FaGoogle className="me-2 text-red-600" />
              <span className="font-bold">Google</span>
            </button>
            <button
              type="button"
              className="btn bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center py-2 rounded-md"
            >
              <FaFacebook className="me-2 text-blue-600" />
              <span className="font-bold">Facebook</span>
            </button>
          </div>

          <div className="divider relative w-full h-0.5 bg-gray-300/30 my-4 flex items-center justify-center">
            <span className="absolute bg-white px-4 font-medium">or</span>
          </div>

          <RegisterForm />

          <p className="border-t pt-8 border-gray-300/30 mt-8 text-center">
            Already have an account?{" "}
            <Link
              className="text-primary-600 hover:underline font-medium"
              href="/login"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
