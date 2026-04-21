import React from "react";
import {
  getAllCategores,
} from "@/api/services/routemisr.services";
import CategoryGrid from "@/components/CategoryGrid/CategoryGrid";
import HeaderPage from "../_components/HeaderPage/HeaderPage";
import { FaLayerGroup } from "react-icons/fa6";

export default async function categories() {
  const response = await getAllCategores();
  const categoresData = response || [];
  console.log("categoryyyyy", categoresData);

  return (
    <>
      <HeaderPage
        title="All Categories"
        description="Browse our wide range of product categories"
        icon={<FaLayerGroup />}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
      ></HeaderPage>
      <CategoryGrid categores={categoresData} />
    </>
  );
}
