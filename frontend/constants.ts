
import { Product, ProductCategory } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'eyewear-1',
    name: 'Gold Aviator Sunglasses',
    category: ProductCategory.EYEWEAR,
    price: 149.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352368/c11_anqy9e.jpg',
    description: 'Premium gold metal aviator frames with blue gradient lenses. A bold statement piece for any look.',
    gender: 'men'
  },
  {
    id: 'eyewear-2',
    name: 'Black Square Sunglasses',
    category: ProductCategory.EYEWEAR,
    price: 129.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352367/c10_kw67cf.jpg',
    description: 'Sleek matte black square frames with dark lenses. Minimalist and modern for everyday wear.',
    gender: 'men'
  },
  {
    id: 'shirt-1',
    name: 'Plaid Flannel Over-Shirt',
    category: ProductCategory.SHIRT,
    price: 135.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352132/c4_pznyx1.jpg',
    description: 'A cozy, heavyweight flannel shirt with a classic green and beige plaid pattern. Perfect for layering.',
    gender: 'men'
  },
  {
    id: 'shirt-2',
    name: 'Classic Denim Layering Shirt',
    category: ProductCategory.SHIRT,
    price: 125.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352131/c2_yhok8y.jpg',
    description: 'A timeless blue denim shirt with a clean wash. Versatile for both casual and smart-casual settings.',
    gender: 'men'
  },
  {
    id: 'shirt-3',
    name: 'Earth Tone Linen Relaxed Shirt',
    category: ProductCategory.SHIRT,
    price: 115.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352130/c3_lj2i51.jpg',
    description: 'A relaxed-fit long-sleeved shirt in a rich earth-tone brown, crafted for comfort and style.',
    gender: 'men'
  },
  {
    id: 'hoodie-1',
    name: 'Designer Pattern Sweatshirt',
    category: ProductCategory.HOODIE,
    price: 350.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352132/c1_ws77mf.jpg',
    description: 'A premium designer sweatshirt featuring a sophisticated geometric pattern and ivory finish.',
    gender: 'men'
  },
  {
    id: 'tshirt-1',
    name: 'Sky Blue Freedom Graphic Tee',
    category: ProductCategory.TSHIRT,
    price: 55.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352131/c5_govlho.jpg',
    description: 'A premium cotton t-shirt in a soft sky blue, featuring a minimalist "FREEDOM" graphic across the chest.',
    gender: 'men'
  },
  {
    id: 'watch-1',
    name: 'Military Field Watch',
    category: ProductCategory.WATCH,
    price: 185.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352134/c8_iocjm0.jpg',
    description: 'Rugged military-style watch with a durable green NATO strap and high-visibility dial.',
    gender: 'men'
  },
  {
    id: 'watch-2',
    name: 'Classic Leather Chrono',
    category: ProductCategory.WATCH,
    price: 245.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352132/c9_mspcxa.jpg',
    description: 'Timeless chronograph with a premium brown leather strap and a sleek minimalist face.',
    gender: 'men'
  },
  {
    id: 'women-1',
    name: 'Floral Pleated Blouse',
    category: ProductCategory.WOMEN_TOP,
    price: 120.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352132/c6_uomhip.jpg',
    description: 'An elegant pleated blouse featuring a rich autumn-inspired floral print and delicate button details.',
    gender: 'women'
  },
  {
    id: 'women-2',
    name: 'Designer Navy Kurta',
    category: ProductCategory.WOMEN_TOP,
    price: 195.00,
    imageUrl: 'https://res.cloudinary.com/dksixhvh5/image/upload/v1774352132/c7_xpdbph.jpg',
    description: 'A sophisticated designer navy kurta with contrasting border details and a minimalist silhouette.',
    gender: 'women'
  }
];

export const APP_NAME = "StyleGenie";
