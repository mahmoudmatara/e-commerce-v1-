import React from "react";
import HeaderPage from "../_components/HeaderPage/HeaderPage";
import { FaLayerGroup } from "react-icons/fa6";
import { getSubCategoriey } from "@/api/services/routemisr.services";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <>
      <main>{children}</main>
    </>
  );
}
