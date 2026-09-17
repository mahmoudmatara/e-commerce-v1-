import { AllProductType, Brand, CategoriesType, Subcategory } from "../types";

export async function getAllCategores(): Promise<CategoriesType[] | undefined> {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch categories (status ${res.status})`);
    }
    const data = await res.json();
    return data.data;
  }

  export async function getAllallproduct(): Promise<AllProductType[] | undefined> {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products`
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch products (status ${res.status})`);
    }
    const data = await res.json();
    return data.data;
  }

  export async function getSpecificProduct(id:string): Promise<AllProductType | undefined> {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`
    );
    if (res.status === 404) {
      return undefined;
    }
    if (!res.ok) {
      throw new Error(`Failed to fetch product ${id} (status ${res.status})`);
    }
    const data = await res.json();
    return data.data;
  }

  export async function getAllBrands(): Promise<{data: Brand[]} | undefined> {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands`
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch brands (status ${res.status})`);
    }
    const data = await res.json();
    return data;
  }

 export async function getSubCategoriesOnCategory(id:string): Promise<{data :Subcategory[], results: number} | undefined> {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch subcategories for ${id} (status ${res.status})`);
    }
    const data = await res.json();
    return data;
  }

 export async function getSubCategoriey(id:string) {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`
    );
    if (res.status === 404) {
      return undefined;
    }
    if (!res.ok) {
      throw new Error(`Failed to fetch category ${id} (status ${res.status})`);
    }
    const data = await res.json();
    return data.data;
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
