import React from "react";
import HeaderPage from "../_components/HeaderPage/HeaderPage";
import { SiAdidas } from "react-icons/si";
import CategoryGrid from "@/components/CategoryGrid/CategoryGrid";
import { getAllBrands } from "@/api/services/routemisr.services";
export const revalidate = 86400;


export default async function brands() {
  const response = await getAllBrands();
  const brandsData = response?.data || [];
  console.log("categoryyyyy", brandsData);

  return (
    <>
      <HeaderPage
        title="Top Brands"
        description="Shop from your favorite brands"
        icon={<SiAdidas />}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]}
      ></HeaderPage>
      <CategoryGrid categores={brandsData} />
    </>
  );
}
