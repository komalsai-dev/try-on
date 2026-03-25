
export enum ProductCategory {
  SHIRT = 'Shirt',
  PANTS = 'Pants',
  EYEWEAR = 'Eyewear',
  NECKLACE = 'Necklace',
  HEADWEAR = 'Headwear',
  HOODIE = 'Hoodie',
  TSHIRT = 'T-Shirt',
  WATCH = 'Watch',
  WOMEN_TOP = 'Women Top'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  description: string;
  gender: 'men' | 'women';
}

export enum AppView {
  CATALOG = 'CATALOG',
  CAMERA = 'CAMERA',
  RESULT = 'RESULT'
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system'
}

export interface TryOnRequest {
  product: Product;
  userImageBase64: string;
}

export interface TryOnResult {
  generatedImageBase64: string | null;
  loading: boolean;
  error: string | null;
}
