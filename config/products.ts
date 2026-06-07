export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  discountPrice?: number;
  rating: string;
  stock?: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "cotton-overshirt",
    name: "Relaxed Cotton Overshirt",
    category: "Clothing",
    price: 64,
    oldPrice: 82,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "leather-tote",
    name: "Premium Leather Tote",
    category: "Bags",
    price: 118,
    oldPrice: 145,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "running-sneakers",
    name: "Minimal Running Sneakers",
    category: "Shoes",
    price: 96,
    oldPrice: 120,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "woven-throw",
    name: "Woven Lounge Throw",
    category: "Home",
    price: 52,
    oldPrice: 68,
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1540638349517-3abd5afc5847?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ribbed-knit-set",
    name: "Daily Ribbed Knit Set",
    category: "Clothing",
    price: 89,
    oldPrice: 110,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "travel-backpack",
    name: "Soft Travel Backpack",
    category: "Bags",
    price: 76,
    oldPrice: 94,
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "coffee-bundle",
    name: "Ceramic Coffee Bundle",
    category: "Home",
    price: 42,
    oldPrice: 58,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "street-sneakers",
    name: "Neutral Street Sneakers",
    category: "Shoes",
    price: 104,
    oldPrice: 138,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
  },
];
