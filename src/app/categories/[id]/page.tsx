import Link from "next/link";
import {
  getSubCategoriesOnCategory,
  getSubCategoriey,
} from "@/api/services/routemisr.services";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";
import { LuFolderOpen } from "react-icons/lu";
import HeaderPage from "@/app/_components/HeaderPage/HeaderPage";

export default async function SubcategoriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [categoryData, subRes] = await Promise.all([
    getSubCategoriey(id),
    getSubCategoriesOnCategory(id),
  ]);

  const subCategories = subRes?.data || [];
  const count = subRes?.results || 0;
  const categoryName = categoryData?.name || "Category";

  console.log("Category Info:", categoryData);

  return (
    <>
      <HeaderPage
        title={categoryName}
        description={`Explore all subcategories under ${categoryName}`}
        icon={categoryData?.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: categoryName },
        ]}
      />
      <div className="container mx-auto px-4 py-10">
        <Link
          className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors mb-6"
          href="/categories"
        >
          <HiArrowLongLeft className="w-5 h-5" />
          <span>Back to Categories</span>
        </Link>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {count} Subcategories found
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {subCategories.map((sub: any) => (
            <Link
              key={sub._id}
              href={`/products?subcategory=${sub._id}`}
              className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
                <LuFolderOpen className="w-8 h-8 text-green-600" />
              </div>

              <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-600 transition-colors mb-2">
                {sub.name}
              </h3>

              <div className="flex items-center gap-2 text-sm text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Browse Products</span>
                <HiArrowLongRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>

        {count === 0 && (
          <div className="text-center py-20 text-gray-500">
            No subcategories found for this category.
          </div>
        )}
      </div>
    </>
  );
}
