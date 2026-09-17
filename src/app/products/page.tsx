import { getAllallproduct } from "@/api/services/routemisr.services";
import React from "react";
import ProductCard from "../_components/ProductCard/ProductCard";
import HeaderPage from "./../_components/HeaderPage/HeaderPage";
import { FaBoxOpen } from "react-icons/fa6";

export default async function shop({
  searchParams,
}: {
  searchParams: Promise<{ subcategory?: string }>;
}) {
  const { subcategory } = await searchParams;
  const allproduct = await getAllallproduct();
  const filteredProducts = subcategory
    ? allproduct?.filter((product) =>
        product.subcategory?.some((sub) => sub._id === subcategory)
      )
    : allproduct;
  console.log("Products Data:", filteredProducts);

  return (
    <>
      <HeaderPage
        title="All Products"
        description="Explore our complete product collection"
        icon={<FaBoxOpen />}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "All Products" }]}
      ></HeaderPage>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 text-sm text-gray-500">
          Showing {filteredProducts?.length || 0} products
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts && filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400">
              No products available at the moment.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
