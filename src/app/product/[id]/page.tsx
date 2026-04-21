import React from "react";
import { FaRegHeart, FaStarHalfAlt } from "react-icons/fa";
import {
  FaStar,
  FaCartShopping,
  FaBolt,
  FaShareNodes,
  FaTruckFast,
  FaArrowRotateLeft,
  FaShieldHalved,
  FaHeart,
} from "react-icons/fa6";
import {
  getAllallproduct,
  getSpecificProduct,
} from "@/api/services/routemisr.services";
import CountQuntity from "./../../../components/CountQuntity/CountQuntity";
import ProductTabs from "@/app/_components/NavTabs/NavTabs";
import AddCart from "@/app/_components/AddCart/AddCart";
import ProductImageSlider from "@/app/_components/ProductImageSlider/ProductImageSlider";
import WishlistButton from "@/components/HeartBtn/HeartBtn";
import ProductCard from "@/app/_components/ProductCard/ProductCard";
import SimilarProducts from "./../../../components/SupProducts/SupProducts";

export default async function productDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const allproduct = await getAllallproduct();
  console.log("allproduct", allproduct);

  const productDetails = await getSpecificProduct(id);
  // console.log(productDetails);

  const relatedProducts = allproduct?.filter(
    (item: any) =>
      (item.category._id === productDetails?.category._id ||
        item.brand._id === productDetails?.brand._id) &&
      item._id !== productDetails?._id
  );

  return (
    <section id="product-detail" className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 py-3">
          <div id="product-images" className="lg:w-1/4">
            <ProductImageSlider
              images={productDetails?.images || []}
              title={productDetails?.title || "Product"}
            />
          </div>
          <div id="product-info" className="lg:w-2/2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-50 text-green-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  {productDetails?.category.name}
                </span>
                <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  {productDetails?.brand.name}
                </span>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                {productDetails?.title}
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const rating = productDetails?.ratingsAverage || 0;

                    if (rating >= star) {
                      return <FaStar key={star} />;
                    } else if (rating >= star - 0.5) {
                      return <FaStarHalfAlt key={star} />;
                    } else {
                      return <FaStar key={star} className="text-gray-300" />;
                    }
                  })}
                </div>
                <span className="text-sm text-gray-600">
                  {productDetails?.ratingsAverage} (
                  {productDetails?.reviews?.length} reviews)
                </span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-3">
                  {productDetails?.priceAfterDiscount ? (
                    <>
                      <span className="text-3xl font-bold text-gray-900">
                        {productDetails.priceAfterDiscount} EGP
                      </span>
                      <span className="text-xl text-gray-400 line-through">
                        {productDetails.price} EGP
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">
                      {productDetails?.price} EGP
                    </span>
                  )}
                </div>

                {productDetails?.priceAfterDiscount && (
                  <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                    Save{" "}
                    {Math.round(
                      ((productDetails.price -
                        productDetails.priceAfterDiscount) /
                        productDetails.price) *
                        100
                    )}
                    %
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700 font-medium">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  In Stock
                </span>
              </div>

              <div className="border-t border-gray-100 pt-5 mb-6">
                <p className="text-gray-600 leading-relaxed">
                  {productDetails?.description}
                </p>
              </div>

              <CountQuntity productDetails={productDetails} />

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <AddCart
                  productId={productDetails?.id!}
                  className="flex-1 bg-green-600 cursor-pointer text-white py-4 rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-lg"
                  title={
                    <>
                      <FaCartShopping className="inline-block ml-1" /> Add to
                      Cart
                    </>
                  }
                />
                <button className="flex-1 bg-gray-900 cursor-pointer text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition flex items-center justify-center gap-2">
                  <FaBolt /> Buy Now
                </button>
              </div>

              <div className="flex gap-3 mb-6">
                <WishlistButton
                  productId={productDetails?.id!}
                  className="flex-1 border-2 cursor-pointer border-gray-200 py-3 px-4 rounded-xl font-medium text-gray-700 hover:border-green-300 hover:text-green-500 transition flex items-center justify-center gap-2"
                  activeIcon={<FaHeart size={17} />}
                  passiveIcon={<FaRegHeart size={17} />}
                  text="Add to Wishlist"
                />{" "}
                <button className="border-2 cursor-pointer border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:border-green-300 hover:text-green-500 transition">
                  <FaShareNodes />
                </button>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
                      <FaTruckFast />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">
                        Free Delivery
                      </h4>
                      <p className="text-xs text-gray-500">
                        Orders over 500 EGP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
                      <FaArrowRotateLeft />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">
                        30 Days Return
                      </h4>
                      <p className="text-xs text-gray-500">Money back</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
                      <FaShieldHalved />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">
                        Secure Payment
                      </h4>
                      <p className="text-xs text-gray-500">100% Protected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ProductTabs product={productDetails} />{" "}
      </div>
      <SimilarProducts allproduct={relatedProducts} />
    </section>
  );
}
