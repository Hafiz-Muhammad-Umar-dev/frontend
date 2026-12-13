import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getStoredProducts, getStoredOrders, getStoreContent } from "@/lib/storage";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  if (!isAdminAuthenticated()) {
    redirect("/admin");
  }

  const initialProducts = getStoredProducts();
  const initialOrders = getStoredOrders();
  const initialContent = getStoreContent();

  return (
    <AdminDashboardClient
      initialProducts={initialProducts}
      initialOrders={initialOrders}
      initialContent={initialContent}
    />
  );
}
