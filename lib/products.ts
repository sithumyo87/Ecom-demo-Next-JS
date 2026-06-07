import { Product } from "@/config/products";
import { prisma } from "@/lib/prisma";

export type ProductInput = Omit<Product, "id">;

type PrismaProduct = Awaited<ReturnType<typeof prisma.product.findFirst>>;

function mapProduct(product: NonNullable<PrismaProduct>): Product {
  return {
    id: String(product.id),
    name: product.name,
    category: product.category,
    price: Number(product.price),
    oldPrice: Number(product.oldPrice),
    discountPrice: Number(product.discountPrice),
    rating: product.rating,
    stock: product.stock,
    image: product.image,
  };
}

export async function getProducts() {
  const products = await prisma.product.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return products.map(mapProduct);
}

export async function getProduct(productId: string) {
  const id = Number(productId);

  if (!Number.isInteger(id)) {
    return null;
  }

  const product = await prisma.product.findUnique({
    where: {
      id,
    },
  });

  return product ? mapProduct(product) : null;
}

export async function createProduct(product: ProductInput) {
  const createdProduct = await prisma.product.create({
    data: {
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      discountPrice: product.discountPrice ?? 0,
      rating: product.rating,
      stock: product.stock ?? 0,
      image: product.image,
    },
  });

  return mapProduct(createdProduct);
}

export async function updateProduct(productId: string, product: ProductInput) {
  const id = Number(productId);

  if (!Number.isInteger(id)) {
    return null;
  }

  try {
    const updatedProduct = await prisma.product.update({
      where: {
        id,
      },
      data: {
        name: product.name,
        category: product.category,
        price: product.price,
        oldPrice: product.oldPrice,
        discountPrice: product.discountPrice ?? 0,
        rating: product.rating,
        stock: product.stock ?? 0,
        image: product.image,
      },
    });

    return mapProduct(updatedProduct);
  } catch {
    return null;
  }
}

export async function deleteProduct(productId: string) {
  const id = Number(productId);

  if (!Number.isInteger(id)) {
    return false;
  }

  try {
    await prisma.product.delete({
      where: {
        id,
      },
    });

    return true;
  } catch {
    return false;
  }
}
