import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStoredProducts, saveStoredProducts } from "@/lib/storage";
import { Product } from "@/lib/products";

export async function GET() {
  try {
    const products = getStoredProducts();
    return NextResponse.json(products);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const products = getStoredProducts();

    const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const newProduct: Product = {
      id: Number(body.id) || newId,
      name: body.name || "New Product",
      brand: body.brand || "Khaadi",
      price: Number(body.price) || 299,
      oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
      category: body.category || "unstitched",
      image: body.image || "/images/product-1.jpeg",
      badge: body.badge || undefined,
      sizes: body.sizes || ["XS", "S", "M", "L", "XL"],
      description: body.description || "",
      fabric: body.fabric || "Premium Fabric",
    };

    products.unshift(newProduct);
    saveStoredProducts(products);

    return NextResponse.json({ success: true, product: newProduct });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === Number(body.id));

    if (index === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    products[index] = {
      ...products[index],
      ...body,
      id: Number(body.id),
      price: Number(body.price),
      oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
    };

    saveStoredProducts(products);

    return NextResponse.json({ success: true, product: products[index] });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    let products = getStoredProducts();
    const initialLength = products.length;
    products = products.filter((p) => p.id !== Number(id));

    if (products.length === initialLength) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    saveStoredProducts(products);

    return NextResponse.json({ success: true, message: "Product deleted" });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
