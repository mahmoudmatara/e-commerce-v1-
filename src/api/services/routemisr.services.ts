import { AllProductType, Brand, CategoriesType, Subcategory } from "../types";

export async function getAllCategores(): Promise<CategoriesType[] | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories`
      );
      const data = await res.json();
      return data.data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

  export async function getAllallproduct(): Promise<AllProductType[] | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products`
      );
      const data = await res.json();
      return data.data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

  export async function getSpecificProduct(id:string): Promise<AllProductType | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      const data = await res.json();
      console.log(data);
      
      return data.data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

  export async function getAllBrands(): Promise<{data: Brand[]} | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/brands`
      );
      const data = await res.json();
      return data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

 export async function getSubCategoriesOnCategory(id:string): Promise<{data :Subcategory[], results: number} | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`
      );
      const data = await res.json();
      console.log(data);
      return data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

 export async function getSubCategoriey(id:string) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${id}`
      );
      const data = await res.json();
      console.log(data);
      return data.data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

  export async function getAllOrdersUser(id:string){
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`
      );
      const data = await res.json();
      return data;
    } catch (error: any) {
      console.error("Fetch failed with cause:", error.cause || error);
      return undefined;
    }
  }

