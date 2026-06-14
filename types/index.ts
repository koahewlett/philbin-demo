export type ProductCategory = "Dog Food" | "Cat Food" | "Treats" | "Toys" | "Accessories";
export type PetType = "Dog" | "Cat" | "Both";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  price: number;
  compare_at_price: number | null;
  category: ProductCategory | string;
  pet_type: PetType | string;
  image_url: string | null;
  gallery_urls: string[] | null;
  sku: string | null;
  stock_quantity: number;
  is_featured: boolean;
  is_active: boolean;
  ingredients: string | null;
  safety_notes: string | null;
  created_at: string;
  updated_at?: string;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
  stock_quantity: number;
};

export type ShippingAddress = {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};
