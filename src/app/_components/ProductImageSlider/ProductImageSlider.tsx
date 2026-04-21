"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

interface Props {
  images: string[];
  title: string;
}

export default function ProductImageSlider({ images, title }: Props) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
      <Swiper
        spaceBetween={10}
        // navigation={true}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[FreeMode, Thumbs]}
        className="mb-4 rounded-lg overflow-hidden border border-gray-100"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`${title} - ${index}`}
              className="w-full h-100 object-cover bg-white"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="thumbs-slider mt-2"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className="cursor-pointer group">
            <div
              className="border-2 border-transparentgroup-hover:border-green-500 group-[.swiper-slide-thumb-active]:border-green-500 rounded-md overflow-hidden transition-all duration-300"
            >
              <img
                src={img}
                alt={`thumbnail ${index}`}
                className="w-full h-28 object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
