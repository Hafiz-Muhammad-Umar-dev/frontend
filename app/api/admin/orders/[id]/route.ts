import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStoredOrders, saveStoredOrders } from "@/lib/storage";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { status } = await req.json();
    const id = params.id;

    if (!status) {
      return NextResponse.json({ error: "Status required" }, { status: 400 });
    }

    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    orders[index].status = status;
    saveStoredOrders(orders);

    return NextResponse.json({ success: true, order: orders[index] });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
