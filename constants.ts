import { Product } from './types';

// Main page bar
export const CATEGORIES = [
  "Cleaning & Household",
  "Sanitary & Personal Care",
  "Biscuits & Snacks",
  "Ice Cream & Frozen Items",
  "Crockery & Kitchen Items"
];

export const PRODUCTS: Product[] = [
  // Cleaning & Household
  {
    id: "1",
    name: "Soft Broom (Phool Jharoo)",
    category: "Cleaning & Household",
    price: 250,
    stock: 50,
    unit: "pc",
    image: "https://img.drz.lazcdn.com/static/pk/p/11a0bcf1276e37c70836f7db0e2e6ebc.jpg_720x720q80.jpg"
  },
  {
    id: "2",
    name: "Lemon Max Bar",
    category: "Cleaning & Household",
    price: 80,
    stock: 100,
    unit: "bar",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAv8N3sfoTGByJ7THpGyHS2T808Ev6IzUP-Q&s"
  },
  {
    id: "3",
    name: "Surf Excel 1kg",
    category: "Cleaning & Household",
    price: 550,
    stock: 30,
    unit: "pack",
    image: "https://www.catchnpack.pk/wp-content/uploads/2023/02/Surf-Excel-Washing-Powder-1kg.png"
  },

  // Sanitary & Personal Care
  {
    id: "4",
    name: "Lux Soap Rose",
    category: "Sanitary & Personal Care",
    price: 120,
    stock: 200,
    unit: "bar",
    image: "https://springs.com.pk/cdn/shop/files/8961014237405_b0f99378-8d89-4355-a0b7-47660ae3bc16.jpg?v=1747831770"
  },
  {
    id: "5",
    name: "Lifebuoy Shampoo",
    category: "Sanitary & Personal Care",
    price: 350,
    stock: 45,
    unit: "bottle",
    image: "https://enemmall.com/cdn/shop/files/3311672.jpg?v=1757331041"
  },
  {
    id: "6",
    name: "Colgate Toothpaste",
    category: "Sanitary & Personal Care",
    price: 180,
    stock: 80,
    unit: "tube",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJr9xj9b6Tp8-soTWEGka4LujTSZNFQRQgUA&s"
  },

  // Biscuits & Snacks
  {
    id: "7",
    name: "Sooper Biscuits (Family Pack)",
    category: "Biscuits & Snacks",
    price: 120,
    stock: 150,
    unit: "pack",
    image: "https://chaseplus.com.pk/cdn/shop/files/PF-Sooper-Chocolate-Biscuits-H-R-Rs.-40.jpg?v=1756535924"
  },
  {
    id: "8",
    name: "Lays Masala",
    category: "Biscuits & Snacks",
    price: 100,
    stock: 60,
    unit: "pack",
    image: "https://nayabazar.pk/images/products/K3TUkLbWNTBpmfE.jpeg"
  },
  {
    id: "9",
    name: "Rio Chocolate",
    category: "Biscuits & Snacks",
    price: 50,
    stock: 200,
    unit: "pack",
    image: "https://springs.com.pk/cdn/shop/files/8964002759132.jpg?v=1747848483"
  },

  // Ice Cream & Frozen Items
  {
    id: "10",
    name: "Omore Vanilla Cup",
    category: "Ice Cream & Frozen Items",
    price: 80,
    stock: 40,
    unit: "cup",
    image: "https://images.deliveryhero.io/image/darsktores-pk/9553JJ-1144.png?height=480"
  },
  {
    id: "11",
    name: "Frozen Chicken Nuggets",
    category: "Ice Cream & Frozen Items",
    price: 850,
    stock: 20,
    unit: "pack",
    image: "https://shopsabroso.pk/cdn/shop/files/Nuggets-std-copy.jpg?v=1729254796"
  },

  // Crockery & Kitchen Items
  {
    id: "12",
    name: "Glass Set (6 pcs)",
    category: "Crockery & Kitchen Items",
    price: 1200,
    stock: 15,
    unit: "set",
    image: "https://www.adornia.pk/images/product_gallery/1717062458_IMG_8746_(1).webp"
  },
  {
    id: "13",
    name: "Melamine Dinner Plate",
    category: "Crockery & Kitchen Items",
    price: 250,
    stock: 100,
    unit: "pc",
    image: "https://static-01.daraz.pk/p/917781a71a7d246709e88252afaf0c99.jpg"
  },
  {
    id: "14",
    name: "Non-Stick Frying Pan",
    category: "Crockery & Kitchen Items",
    price: 1800,
    stock: 10,
    unit: "pc",
    image: "https://majesticchef.pk/cdn/shop/files/5964138F-76A7-4788-9B90-34647F691EB1.png?v=1721333761"
  },
  {
    id: "15",
    name: "Harpic",
    category: "Cleaning & Household",
    price: 250,
    stock: 50,
    unit: "pc",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTor7bmZernE0jNC2yQTqL2RjYeqpG2hQmNmA&s"
  },
];

export const DEFAULT_PRODUCTS = PRODUCTS.map(({ id, ...rest }) => rest);
