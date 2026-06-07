import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import {
  deleteProduct,
  getProduct,
  ProductInput,
  updateProduct,
} from "@/lib/products";

type RouteContext = {
  params: Promise<{ id: string }>;
};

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

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const product = await getProduct(id);

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not load product with Prisma." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { id } = await context.params;
    const product = parseProductPayload(await request.json());
    const validationError = validateProductPayload(product);

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const updatedProduct = await updateProduct(id, product);

    if (!updatedProduct) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ product: updatedProduct });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not update product with Prisma." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { id } = await context.params;
    const deleted = await deleteProduct(id);

    if (!deleted) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Could not delete product with Prisma." },
      { status: 500 },
    );
  }
}
