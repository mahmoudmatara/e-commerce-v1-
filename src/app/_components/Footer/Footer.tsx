import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaTruck,
  FaRotateLeft,
  FaShieldHalved,
  FaHeadset,
  FaLocationDot,
} from "react-icons/fa6";
import {
  FaCreditCard,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="bg-primary-50">
        <div className="container mx-auto px-4 py-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dcfce7] flex items-center justify-center shrink-0">
                <FaTruck className="text-primary-600 text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  Free Shipping
                </h4>
                <p className="text-gray-500 text-xs">On orders over 500 EGP</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dcfce7] flex items-center justify-center shrink-0">
                <FaRotateLeft className="text-primary-600 text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  Easy Returns
                </h4>
                <p className="text-gray-500 text-xs">14-day return policy</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dcfce7] flex items-center justify-center shrink-0">
                <FaShieldHalved className="text-primary-600 text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  Secure Payment
                </h4>
                <p className="text-gray-500 text-xs">100% secure checkout</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dcfce7] flex items-center justify-center shrink-0">
                <FaHeadset className="text-primary-600 text-lg" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  24/7 Support
                </h4>
                <p className="text-gray-500 text-xs">Contact us anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer id="footer" className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Column 1: Brand & Contact */}
            <div className="lg:col-span-4">
              <Link className="inline-block mb-6" href="/">
                <div className="bg-white rounded-lg px-4 py-2 inline-block">
                  <img
                    alt="FreshCart Logo"
                    className="h-8 w-auto"
                    src="https://freshcart.codescandy.com/assets/images/logo/freshcart-logo.svg" // يفضل تحط اللوجو في folder الـ public
                  />
                </div>
              </Link>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>
              <div className="space-y-3 mb-6">
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-3 text-gray-400 hover:text-green-400 transition-colors text-sm"
                >
                  <FaPhone className="text-green-500" />
                  <span>+1 (800) 123-4567</span>
                </a>
                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-green-400 transition-colors text-sm"
                >
                  <FaEnvelope className="text-green-500" />
                  <span>support@freshcart.com</span>
                </a>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <FaLocationDot className="text-green-500 mt-0.5" />
                  <span>123 Commerce Street, New York, NY 10001</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-3">
                {[
                  { icon: <FaFacebookF />, href: "#" },
                  { icon: <FaTwitter />, href: "#" },
                  { icon: <FaInstagram />, href: "#" },
                  { icon: <FaYoutube />, href: "#" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-semibold text-lg mb-5">Shop</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/products"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/categories"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/brands"
                  >
                    Brands
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/brands"
                  >
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/brands"
                  >
                    Men's Fashion
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/brands"
                  >
                    Women's Fashion
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-semibold text-lg mb-5">Account</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/profile"
                  >
                    My Account
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/wishlist"
                  >
                    Order History
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/cart"
                  >
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/cart"
                  >
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/cart"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/cart"
                  >
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-semibold text-lg mb-5">Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/contact"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/help"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/shipping"
                  >
                    Shipping Info
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/shipping"
                  >
                    Returns & Refunds
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/shipping"
                  >
                    Track Order
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-semibold text-lg mb-5">Legal</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/privacy"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/terms"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                    href="/terms"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm text-center md:text-left">
                © 2026 FreshCart. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                {["Visa", "Mastercard", "PayPal"].map((pay) => (
                  <div
                    key={pay}
                    className="flex items-center gap-2 text-gray-500 text-sm"
                  >
                    <FaCreditCard />
                    <span>{pay}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
