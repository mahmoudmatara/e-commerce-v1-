import { getAllallproduct } from "@/api/services/routemisr.services";
import React from "react";
import ProductCard from "../_components/ProductCard/ProductCard";
import HeaderPage from "../_components/HeaderPage/HeaderPage";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q || "").trim().toLowerCase();
  const allproduct = await getAllallproduct();

  const results = query
    ? allproduct?.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.category?.name?.toLowerCase().includes(query) ||
          product.brand?.name?.toLowerCase().includes(query)
      )
    : [];

  return (
    <>
      <HeaderPage
        title={q ? `Results for "${q}"` : "Search"}
        description={
          query
            ? `${results?.length || 0} products found`
            : "Type something in the search bar to find products"
        }
        icon={<FaMagnifyingGlass />}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      ></HeaderPage>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {results && results.length > 0 ? (
            results.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400">
              {query
                ? `No products matched "${q}".`
                : "Start typing to search our catalog."}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
