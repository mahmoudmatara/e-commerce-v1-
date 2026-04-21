"use client";
import { CartProduct } from "@/api/types";
import { displayUserCart } from "@/app/cart/cart.actions";
import { displayUserWishList } from "@/app/wishlist/wishlist.action";
import { createContext, ReactNode, useEffect, useState } from "react";

export const CartContext = createContext({
  countCart: 0,
  countWishList: 0,
  setcountCart(num: number) {},
  setcountWishList(num: number) {},
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [countCart, setcountCart] = useState(0);
  const [countWishList, setcountWishList] = useState(0);

  async function getUserCart() {
    const res = await displayUserCart();
    // console.log("context from cart", res.data.products);
    let sum = 0;

    res?.data?.products?.forEach((product: CartProduct) => {
      sum += product.count;
    });
    setcountCart(sum);
    // console.log(sum);
  }

  async function getUserWishList() {
    const res = await displayUserWishList();
    // console.log("context from wishList", res);
    setcountWishList(res?.count);
    // console.log(sum);
  }
  useEffect(() => {
    getUserCart();
    getUserWishList();
  }, []);

  return (
    <CartContext.Provider
      value={{ setcountCart, countCart, setcountWishList, countWishList }}
    >
      {children}
    </CartContext.Provider>
  );
}
