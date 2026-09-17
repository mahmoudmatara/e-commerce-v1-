"use client";
import {
  addProductWishList,
  deleteUsertWishList,
} from "@/app/wishlist/wishlist.action";
import { CartContext } from "@/context/Context";
import { ReactNode, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

interface AddProductBtn {
  productId: string;
  className: string;
  activeIcon: ReactNode;
  passiveIcon: ReactNode;
  text?: string;
}

export default function WishlistButton({
  productId,
  className,
  activeIcon,
  passiveIcon,
  text,
}: AddProductBtn) {
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  const { countWishList, setcountWishList, wishListIds, setWishListIds } =
    useContext(CartContext);

  useEffect(() => {
    setIsLiked(wishListIds.includes(productId));
  }, [wishListIds, productId]);

  async function handleToggleWishlist() {
    if (loading) return;

    setLoading(true);
    const isCurrentlyLiked = isLiked;

    try {
      if (isCurrentlyLiked) {
        const res = await deleteUsertWishList(productId);
        if (res.status === "success") {
          setIsLiked(false);
          setcountWishList(countWishList - 1);
          setWishListIds((prev) => prev.filter((id) => id !== productId));
          toast.success(res.message, { position: "top-center" });
        } else {
          toast.error(res.message || "Failed to remove");
        }
      } else {
        const res = await addProductWishList(productId);
        if (res.status === "success") {
          setIsLiked(true);
          setcountWishList(countWishList + 1);
          setWishListIds((prev) => [...prev, productId]);
          toast.success(res.message, { position: "top-center" });
        } else {
          toast.error(res.message, { position: "top-center" });
        }
      }
    } catch (error: any) {
      toast.error(error.message, { position: "top-center" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      disabled={loading}
      onClick={(e) => {
        e.preventDefault();
        handleToggleWishlist();
      }}
      className={`${className} flex items-center justify-center gap-2 transition-all duration-300
        ${
          isLiked
            ? "text-red-500 bg-red-50 border-red-100"
            : "text-gray-600 hover:text-green-500"
        } 
        ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      title={isLiked ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isLiked ? activeIcon : passiveIcon}
      {text && <span className="font-medium">{text}</span>}
    </button>
  );
}
