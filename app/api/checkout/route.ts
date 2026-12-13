import { NextResponse } from "next/server";
import { getStoredProducts, getStoredOrders, saveStoredOrders, Order, OrderItem } from "@/lib/storage";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, address, city, postal, items } = body;

    if (!name || !phone || !address || !city || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Missing required checkout fields or cart items" }, { status: 400 });
    }

    const allProducts = getStoredProducts();
    let calculatedSubtotal = 0;
    const verifiedItems: OrderItem[] = [];

    for (const item of items) {
      const product = allProducts.find((p) => p.id === Number(item.id));
      if (!product) {
        return NextResponse.json({ error: `Product ID ${item.id} not found` }, { status: 400 });
      }
      const qty = Math.max(1, Number(item.qty || item.quantity || 1));
      const price = product.price; // Server-side actual price!

      calculatedSubtotal += price * qty;
      verifiedItems.push({
        id: product.id,
        name: product.name,
        size: item.size || "Standard",
        quantity: qty,
        price: price,
      });
    }

    const shipping = calculatedSubtotal >= 15000 ? 0 : 350;
    const total = calculatedSubtotal + shipping;

    const orderId = "IMP-" + Math.floor(100000 + Math.random() * 900000);
    const dateStr = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const newOrder: Order = {
      id: orderId,
      customer: name,
      email: email || "",
      phone,
      address,
      city,
      postal: postal || "",
      date: dateStr,
      subtotal: calculatedSubtotal,
      shipping,
      total,
      status: "Pending",
      items: verifiedItems,
    };

    const orders = getStoredOrders();
    orders.unshift(newOrder);
    saveStoredOrders(orders);

    return NextResponse.json({
      success: true,
      orderId,
      total,
      message: "Order placed successfully",
    });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Failed to process checkout" }, { status: 500 });
  }
}
