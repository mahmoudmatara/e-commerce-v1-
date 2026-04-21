"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const sliderData = [
  {
    id: 1,
    title: "Fresh Products Delivered to your Door",
    description: "Get 20% off your first order",
    bgImage: "https://freshcart-route.vercel.app/_next/static/media/home-slider-1.d79601a8.png",
    btnPrimary: "Shop Now",
    btnSecondary: "View Deals",
    accentColor: "text-green-500",
  },
  {
    id: 2,
    title: "Premium Quality Guaranteed",
    description: "Fresh from farm to your table",
    bgImage: "https://freshcart-route.vercel.app/_next/static/media/home-slider-1.d79601a8.png",
    btnPrimary: "Shop Now",
    btnSecondary: "Learn More",
    accentColor: "text-blue-500",
  },
  {
    id: 3,
    title: "Fast & Free Delivery",
    description: "Same day delivery available",
    bgImage: "https://freshcart-route.vercel.app/_next/static/media/home-slider-1.d79601a8.png",
    btnPrimary: "Order Now",
    btnSecondary: "Delivery info",
    accentColor: "text-blue-500",
  },
];

export default function HomeSlider() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="h-100 lg:h-112.5 bg-gray-100 animate-pulse rounded-xl" />;
  }

  return (
    <div className="relative group overflow-hidden font-sans h-100">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        pagination={{
          el: ".custom-pagination", 
          clickable: true,
          renderBullet: function (index, className) {
            return `<span class="${className}"></span>`;
          },
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        className="h-100 lg:h-112.5"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              style={{
                backgroundImage: `url(${slide.bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="h-full flex items-center justify-center relative"
            >
              <div className="absolute inset-0 bg-linear-to-r from-green-500/90 to-green-400/50" />

              <div className="container mx-auto px-8 lg:px-16 relative z-10">
                <div className="max-w-xl text-white">
                  <h2 className="text-4xl lg:text-5xl font-medium mb-4 leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-lg lg:text-xl opacity-90 mb-8 font-normal">
                    {slide.description}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="/products"
                      className={`bg-white ${slide.accentColor} px-8 py-3 rounded-lg font-medium hover:scale-105 transition-transform shadow-lg`}
                    >
                      {slide.btnPrimary}
                    </a>
                    <a
                      href="/deals"
                      className="bg-transparent border-2 border-white/50 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-green-600 transition-all shadow-lg"
                    >
                      {slide.btnSecondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer bg-white/90 hover:bg-white text-green-600 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-xl transition-all hover:scale-110 border border-green-100">
        <FaChevronLeft className="text-xl" />
      </div>
      <div className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer bg-white/90 hover:bg-white text-green-600 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-xl transition-all hover:scale-110 border border-green-100">
        <FaChevronRight className="text-xl" />
      </div>

      <div className="custom-pagination swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal bottom-6! left-1/2! !-translate-x-1/2 z-20! flex! gap-1! w-auto!">
      </div>

    </div>
  );
}