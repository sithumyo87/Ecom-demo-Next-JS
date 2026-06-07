import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Classic Wool Blend Trench Coat",
    category: "Clothing",
    price: 189.99,
    oldPrice: 249.99,
    discountPrice: 169.99,
    rating: "4.9",
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Premium Oversized Cotton Hoodie",
    category: "Clothing",
    price: 59.99,
    oldPrice: 89.99,
    discountPrice: 49.99,
    rating: "4.7",
    stock: 35,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Vintage Denim Jacket",
    category: "Clothing",
    price: 79.99,
    oldPrice: 119.99,
    discountPrice: 69.99,
    rating: "4.6",
    stock: 22,
    image:
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Slim Fit Urban Cargo Pants",
    category: "Clothing",
    price: 64.99,
    oldPrice: 85.0,
    discountPrice: 55.0,
    rating: "4.5",
    stock: 19,
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
  },

  // ==================== BLOUSES ====================
  {
    name: "Elegant Silk V-Neck Blouse",
    category: "Blouse",
    price: 69.99,
    oldPrice: 99.99,
    discountPrice: 59.99,
    rating: "4.8",
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Casual Linen Button-Down",
    category: "Blouse",
    price: 45.0,
    oldPrice: 60.0,
    discountPrice: 39.99,
    rating: "4.4",
    stock: 28,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Floral Puff Sleeve Top",
    category: "Blouse",
    price: 49.99,
    oldPrice: 75.0,
    discountPrice: 42.0,
    rating: "4.6",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Bohemian Ruffle Trim Blouse",
    category: "Blouse",
    price: 54.99,
    oldPrice: 79.99,
    discountPrice: 49.99,
    rating: "4.7",
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  },

  // ==================== SHOES ====================
  {
    name: "Minimalist White Leather Sneakers",
    category: "Shoes",
    price: 89.99,
    oldPrice: 130.0,
    discountPrice: 79.99,
    rating: "4.8",
    stock: 40,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Classic Suede Chelsea Boots",
    category: "Shoes",
    price: 149.99,
    oldPrice: 199.99,
    discountPrice: 135.0,
    rating: "4.9",
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Responsive Air Running Trainers",
    category: "Shoes",
    price: 110.0,
    oldPrice: 160.0,
    discountPrice: 95.0,
    rating: "4.7",
    stock: 26,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Retro Heritage Athletic Shoes",
    category: "Shoes",
    price: 95.0,
    oldPrice: 125.0,
    discountPrice: 85.0,
    rating: "4.6",
    stock: 17,
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
  },

  // ==================== BACKPACKS ====================
  {
    name: "Waterproof Commuter Laptop Pack",
    category: "Bags",
    price: 75.0,
    oldPrice: 110.0,
    discountPrice: 64.99,
    rating: "4.8",
    stock: 21,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Minimalist Canvas Travel Rucksack",
    category: "Bags",
    price: 55.0,
    oldPrice: 80.0,
    discountPrice: 45.0,
    rating: "4.5",
    stock: 33,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Rugged Outdoor Hiking Backpack",
    category: "Bags",
    price: 125.0,
    oldPrice: 175.0,
    discountPrice: 110.0,
    rating: "4.9",
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Urban Sleek Anti-Theft Pack",
    category: "Bags",
    price: 85.0,
    oldPrice: 120.0,
    discountPrice: 72.5,
    rating: '4.7',
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1622260614154-033fc527a9da?auto=format&fit=crop&w=800&q=80",
  },
];

const users = [
  {
    name: "Admin User",
    email: "admin@example.com",
    passwordHash: "demo-password-hash",
    role: "admin",
  },
  {
    name: "Client User",
    email: "client@example.com",
    passwordHash: "demo-password-hash",
    role: "client",
  },
  {
    name: "Student One",
    email: "student1@example.com",
    passwordHash: "demo-password-hash",
    role: "client",
  },
];

async function main() {
  const productCount = await prisma.product.count();

  if (productCount > 0) {
    console.log(`Skipping product seed: ${productCount} product(s) already exist.`);
  } else {
    await prisma.product.createMany({
      data: products,
    });

    console.log(`Seeded ${products.length} products.`);
  }

  const userCount = await prisma.user.count();

  if (userCount > 0) {
    console.log(`Skipping user seed: ${userCount} user(s) already exist.`);
  } else {
    await prisma.user.createMany({
      data: users,
    });

    console.log(`Seeded ${users.length} users.`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
