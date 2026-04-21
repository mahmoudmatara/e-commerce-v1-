"use client";
import { ReactNode, useContext, useState } from "react";
import { toast } from "sonner";
import { addProductCart } from "@/app/cart/cart.actions";
import { CartContext } from "@/context/Context";
import { FaSpinner } from "react-icons/fa6";

interface AddProductBtn {
  productId: string;
  className: string;
  title: ReactNode;
}

export default function AddCart({
  productId,
  className,
  title,
}: AddProductBtn) {
  const { countCart, setcountCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  async function HandleAddClik() {
    if (loading) return;
    setLoading(true);
    try {
      const productData = await addProductCart(productId);
      // console.log("productData", productData);
      if (productData.status === "success") {
        setcountCart(countCart + 1);
        toast.success(productData.message, {
          position: "top-center",
          duration: 2000,
        });
      } else {
        toast.error(productData.message, {
          position: "top-center",
          duration: 2000,
        });
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={() => HandleAddClik()} className={className}>
      {loading ? (
        <>
          <FaSpinner className="animate-spin" />
        </>
      ) : (
        title
      )}
    </button>
  );
}
