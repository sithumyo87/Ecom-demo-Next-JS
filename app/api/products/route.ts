import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { createProduct, getProducts, ProductInput } from "@/lib/products";

function parseProductPayload(payload: Partial<ProductInput>) {
  return {
    name: String(payload.name ?? "").trim(),
    category: String(payload.category ?? "").trim(),
    price: Number(payload.price ?? 0),
    oldPrice: Number(payload.oldPrice ?? 0),
    discountPrice: Number(payload.discountPrice ?? 0),
    rating: String(payload.rating ?? "4.8").trim(),
    stock: Number(payload.stock ?? 0),
    image: String(payload.image ?? "").trim(),
  };
}

function validateProductPayload(product: ProductInput) {
  if (!product.name || !product.category || !product.image) {
    return "Name, category, and image are required.";
  }

  if (Number.isNaN(product.price) || product.price < 0) {
    return "Price must be a valid number.";
  }

  if (Number.isNaN(product.oldPrice) || product.oldPrice < 0) {
    return "Old price must be a valid number.";
  }

  if (
    product.discountPrice !== undefined &&
    (Number.isNaN(product.discountPrice) || product.discountPrice < 0)
  ) {
    return "Discount price must be a valid number.";
  }

  if (
    product.stock !== undefined &&
    (!Number.isInteger(product.stock) || product.stock < 0)
  ) {
    return "Stock must be a valid whole number.";
  }

  return null;
}

export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          "Could not load products. Check that MySQL is running and Prisma migrations are up to date.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const product = parseProductPayload(await request.json());
    const validationError = validateProductPayload(product);

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const createdProduct = await createProduct(product);

    return NextResponse.json({ product: createdProduct }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not create product with Prisma." },
      { status: 500 },
    );
  }
}
