export interface AllProductType {
    _id: string;
    id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    priceAfterDiscount?: number;
    imageCover: string;
    images: string[];
    sold: number | null;
    ratingsAverage: number;
    ratingsQuantity: number;
    category: CategoriesType;
    brand: Brand;
    subcategory: Subcategory[];
    reviews?: Review[];
  }
  export interface Review {
    _id: string;
    rating: number;
    review: string;
    product: string;
    user: {
      _id: string;
      name: string;
    };
    createdAt: string;
    updatedAt: string;
    __v: number;
  }
  
 export interface CategoriesType {
    image: string;
    name: string;
    _id: string;
    slug: string;
  }
  export interface Brand {
    image: string;
    name: string;
    _id: string;
    slug: string;
  }
  export interface Subcategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
  }

 export  interface ProductCardProps {
    product: AllProductType;
  }

  
  export interface ProductDetails {
    subcategory: Subcategory[];
    _id: string;
    title: string;
    slug: string;
    quantity: number;
    imageCover: string;
    category: Subcategory;
    brand: Brand;
    ratingsAverage: number;
    id: string;
  }
  
  export interface CartProduct {
    count: number;
    _id: string;
    product: ProductDetails;
    price: number;
  }
  
  export interface CartData {
    _id: string;
    cartOwner: string;
    products: CartProduct[];
    createdAt: string; 
    updatedAt: string;
    __v: number;
    totalCartPrice: number;
  }
  
  export interface CartResponse {
    data: CartData;
  }

  export interface ShippingAddress {
    details: string;
    phone: string;
    city: string;
  }
  
  export interface OrderItem {
    count: number;
    _id: string;
    product: ProductDetails; 
    price: number;
  }
  
  export interface UserOrder {
    shippingAddress: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean; 
    isDelivered: boolean;
    _id: string;
    user: {
      _id: string;
      name: string;
      email: string;
      phone: string;
    };
    cartItems: OrderItem[];
    createdAt: string;
    updatedAt: string;
    id: number;
    __v: number;
  }