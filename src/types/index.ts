export interface Product {
  id: string | number;
  slug: string;
  name: string;
  sku?: string;
  price: number;
  imageUrl: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isFlashSale?: boolean;
  originalPrice?: number;
  regularPrice?: number;
  sku_id?: string | number;
}

export interface CartItem extends Product {
  quantity: number;
}