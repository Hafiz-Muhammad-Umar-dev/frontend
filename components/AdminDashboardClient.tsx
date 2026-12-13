"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Product, BRANDS, CATEGORIES, formatPrice } from "@/lib/products";
import { Order, StoreContent } from "@/lib/storage";

type Props = {
  initialProducts: Product[];
  initialOrders: Order[];
  initialContent: StoreContent;
};

export default function AdminDashboardClient({
  initialProducts,
  initialOrders,
  initialContent,
}: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"Overview" | "Orders" | "Products" | "Content">("Overview");

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [content, setContent] = useState<StoreContent>(initialContent);

  const [search, setSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Product Form state
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: "",
    brand: BRANDS[0],
    price: 350,
    oldPrice: undefined,
    category: CATEGORIES[0].slug,
    image: "/images/product-1.jpeg",
    description: "",
    fabric: "Premium Fabric",
    sizes: ["XS", "S", "M", "L", "XL"],
  });

  // Upload state
  const [uploading, setUploading] = useState(false);

  // Content form state
  const [contentForm, setContentForm] = useState<StoreContent>(initialContent);
  const [contentSaved, setContentSaved] = useState(false);

  // Logout
  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  // Stats
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const confirmedOrders = orders.filter((o) => o.status === "Confirmed").length;
  const deliveredOrders = orders.filter((o) => o.status === "Delivered").length;

  // Filtered lists
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.toLowerCase().includes(search.toLowerCase()) ||
      o.city.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = orderStatusFilter === "All" || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Update order status
  const updateOrderStatus = async (orderId: string, newStatus: Order["status"]) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      } else {
        alert(data.error || "Failed to update order status");
      }
    } catch {
      alert("Error updating order status");
    }
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = Boolean(currentProduct.id);
    const endpoint = "/api/admin/products";

    try {
      const res = await fetch(endpoint, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProduct),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        if (isEdit) {
          setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
        } else {
          setProducts((prev) => [data.product, ...prev]);
        }
        setIsEditingProduct(false);
        setCurrentProduct({
          name: "",
          brand: BRANDS[0],
          price: 350,
          category: CATEGORIES[0].slug,
          image: "/images/product-1.jpeg",
          description: "",
          fabric: "Premium Fabric",
          sizes: ["XS", "S", "M", "L", "XL"],
        });
        alert(isEdit ? "Product updated successfully!" : "Product created successfully!");
      } else {
        alert(data.error || "Failed to save product");
      }
    } catch {
      alert("Error saving product");
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert(data.error || "Failed to delete product");
      }
    } catch {
      alert("Error deleting product");
    }
  };

  // Image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setCurrentProduct((prev) => ({ ...prev, image: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch {
      alert("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  // Save Content
  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contentForm),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContent(data.content);
        setContentSaved(true);
        setTimeout(() => setContentSaved(false), 3000);
      } else {
        alert(data.error || "Failed to update content");
      }
    } catch {
      alert("Error saving store content");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#30251F] flex flex-col lg:flex-row">
      {/* SIDEBAR */}
      <aside className="w-full lg:w-72 bg-[#2C1E1A] text-[#E6D2B5] p-6 lg:p-8 flex flex-col justify-between shrink-0">
        <div>
          <div className="mb-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-1">IMPRESSION BOUTIQUE</p>
            <h1 className="font-serif text-2xl text-white">Admin Panel</h1>
          </div>

          <nav className="space-y-2">
            {[
              { id: "Overview", label: "Overview", icon: "◇" },
              { id: "Orders", label: "Orders Management", icon: "📦" },
              { id: "Products", label: "Product Catalog", icon: "✨" },
              { id: "Content", label: "Store Content", icon: "⚙️" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setIsEditingProduct(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-xs uppercase tracking-[0.15em] transition-all ${
                  activeTab === tab.id
                    ? "bg-[#C5A059] text-[#2C1E1A] font-semibold"
                    : "text-[#DCCDBB] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-8 border-t border-white/10 mt-8">
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-xs text-[#DCCDBB] hover:text-white mb-4 transition-colors"
          >
            <span>↗</span> View Live Storefront
          </a>
          <button
            onClick={handleLogout}
            className="w-full border border-white/20 py-3 text-xs uppercase tracking-[0.15em] text-[#E6D2B5] hover:bg-white/10 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-10 lg:p-14 overflow-y-auto">
        {/* OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <div className="space-y-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47D57] mb-2">DASHBOARD SUMMARY</p>
              <h2 className="font-serif text-4xl">Store Overview</h2>
            </div>

            {/* STATS GRID */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-[#DDD5CB] p-6">
                <p className="text-xs uppercase tracking-wider text-[#746B63]">Total Sales</p>
                <p className="font-serif text-3xl mt-3 text-[#30251F]">{formatPrice(totalSales)}</p>
                <p className="text-[11px] text-emerald-600 mt-2">Real backend orders</p>
              </div>

              <div className="bg-white border border-[#DDD5CB] p-6">
                <p className="text-xs uppercase tracking-wider text-[#746B63]">Total Orders</p>
                <p className="font-serif text-3xl mt-3 text-[#30251F]">{orders.length}</p>
                <p className="text-[11px] text-[#746B63] mt-2">{pendingOrders} pending confirmation</p>
              </div>

              <div className="bg-white border border-[#DDD5CB] p-6">
                <p className="text-xs uppercase tracking-wider text-[#746B63]">Delivered Orders</p>
                <p className="font-serif text-3xl mt-3 text-emerald-700">{deliveredOrders}</p>
                <p className="text-[11px] text-[#746B63] mt-2">{confirmedOrders} confirmed</p>
              </div>

              <div className="bg-white border border-[#DDD5CB] p-6">
                <p className="text-xs uppercase tracking-wider text-[#746B63]">Store Products</p>
                <p className="font-serif text-3xl mt-3 text-[#30251F]">{products.length}</p>
                <p className="text-[11px] text-[#746B63] mt-2">Active catalog items</p>
              </div>
            </div>

            {/* RECENT ORDERS */}
            <div className="bg-white border border-[#DDD5CB] p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-2xl">Recent Orders</h3>
                <button
                  onClick={() => setActiveTab("Orders")}
                  className="editorial-link text-xs uppercase tracking-wider"
                >
                  View all orders ↗
                </button>
              </div>

              {orders.length === 0 ? (
                <p className="text-sm text-[#746B63] py-8 text-center">No orders received yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#EDE7DF] text-xs uppercase tracking-wider text-[#746B63]">
                        <th className="pb-3">Order ID</th>
                        <th className="pb-3">Customer</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Total</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE4]">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="hover:bg-[#FAF9F6]">
                          <td className="py-4 font-mono font-medium">{order.id}</td>
                          <td className="py-4">
                            <p className="font-medium">{order.customer}</p>
                            <p className="text-xs text-[#746B63]">{order.phone}</p>
                          </td>
                          <td className="py-4 text-xs text-[#746B63]">{order.date}</td>
                          <td className="py-4 font-semibold">{formatPrice(order.total)}</td>
                          <td className="py-4">
                            <span
                              className={`inline-block px-2.5 py-1 text-xs font-medium rounded ${
                                order.status === "Pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : order.status === "Confirmed"
                                  ? "bg-blue-100 text-blue-800"
                                  : order.status === "Shipped"
                                  ? "bg-purple-100 text-purple-800"
                                  : order.status === "Delivered"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedOrder(order);
                                setActiveTab("Orders");
                              }}
                              className="text-xs uppercase tracking-wider text-[#A47D57] hover:underline"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ORDERS MANAGEMENT TAB */}
        {activeTab === "Orders" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47D57] mb-2">CUSTOMER FULFILLMENT</p>
                <h2 className="font-serif text-4xl">Orders Management</h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Search orders, name, phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border border-[#DDD5CB] bg-white px-4 py-2.5 text-xs sm:w-72"
                />

                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="border border-[#DDD5CB] bg-white px-4 py-2.5 text-xs"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="bg-white border border-[#DDD5CB] p-6 sm:p-8">
              {filteredOrders.length === 0 ? (
                <p className="text-sm text-[#746B63] py-12 text-center">No orders match your search.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#EDE7DF] text-xs uppercase tracking-wider text-[#746B63]">
                        <th className="pb-3">Order ID</th>
                        <th className="pb-3">Customer & Contact</th>
                        <th className="pb-3">Address & City</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Total</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE4]">
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-[#FAF9F6]">
                          <td className="py-4 font-mono font-bold text-[#30251F]">{order.id}</td>
                          <td className="py-4">
                            <p className="font-medium">{order.customer}</p>
                            <p className="text-xs text-[#746B63]">{order.phone} {order.email ? `• ${order.email}` : ""}</p>
                          </td>
                          <td className="py-4 text-xs text-[#746B63] max-w-[200px] truncate">
                            {order.address}, {order.city}
                          </td>
                          <td className="py-4 text-xs text-[#746B63]">{order.date}</td>
                          <td className="py-4 font-semibold">{formatPrice(order.total)}</td>
                          <td className="py-4">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                              className="text-xs border border-[#DDD5CB] bg-white px-2.5 py-1.5 rounded font-medium"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-4 text-right">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="px-3 py-1.5 bg-[#30251F] text-white text-xs uppercase tracking-wider hover:bg-[#A47D57] transition-colors"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* ORDER DETAILS MODAL */}
            {selectedOrder && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white border border-[#DDD5CB] max-w-[650px] w-full p-8 max-h-[90vh] overflow-y-auto shadow-xl">
                  <div className="flex justify-between items-start mb-6 border-b border-[#EDE7DF] pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#A47D57]">Order Details</p>
                      <h3 className="font-serif text-3xl mt-1">{selectedOrder.id}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedOrder(null)}
                      className="w-8 h-8 rounded-full border border-[#DDD5CB] flex items-center justify-center hover:bg-[#FAF9F6]"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 text-sm mb-8 bg-[#FAF9F6] p-5 border border-[#EDE7DF]">
                    <div>
                      <p className="text-xs uppercase text-[#746B63] mb-1">Customer Information</p>
                      <p className="font-semibold text-base">{selectedOrder.customer}</p>
                      <p className="text-xs text-[#746B63] mt-1">Phone: {selectedOrder.phone}</p>
                      {selectedOrder.email && <p className="text-xs text-[#746B63]">Email: {selectedOrder.email}</p>}
                    </div>

                    <div>
                      <p className="text-xs uppercase text-[#746B63] mb-1">Delivery Address</p>
                      <p className="font-medium">{selectedOrder.address}</p>
                      <p className="text-xs text-[#746B63] mt-1">City: {selectedOrder.city} {selectedOrder.postal ? `(${selectedOrder.postal})` : ""}</p>
                      <p className="text-xs text-[#746B63]">Date: {selectedOrder.date}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-serif text-xl mb-4">Purchased Items</h4>
                    <div className="border border-[#EDE7DF] divide-y divide-[#EDE7DF]">
                      {selectedOrder.items.map((item, idx) => (
                        <div key={idx} className="p-4 flex justify-between items-center text-sm">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-[#746B63]">Size: {item.size} • Qty: {item.quantity}</p>
                          </div>
                          <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm border-t border-[#EDE7DF] pt-4 mb-8">
                    <div className="flex justify-between text-[#746B63]">
                      <span>Subtotal</span>
                      <span>{formatPrice(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#746B63]">
                      <span>Shipping</span>
                      <span>{selectedOrder.shipping === 0 ? "Free" : formatPrice(selectedOrder.shipping)}</span>
                    </div>
                    <div className="flex justify-between font-serif text-lg font-bold border-t border-[#EDE7DF] pt-2 text-[#30251F]">
                      <span>Final Total</span>
                      <span>{formatPrice(selectedOrder.total)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-xs uppercase tracking-wider text-[#746B63]">Status:</span>
                      <select
                        value={selectedOrder.status}
                        onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as any)}
                        className="text-xs border border-[#DDD5CB] bg-white px-3 py-2 font-medium"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>

                    <button
                      onClick={() => setSelectedOrder(null)}
                      className="px-6 py-2.5 bg-[#30251F] text-white text-xs uppercase tracking-wider hover:bg-[#A47D57] transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS MANAGEMENT TAB */}
        {activeTab === "Products" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47D57] mb-2">CATALOG INVENTORY</p>
                <h2 className="font-serif text-4xl">Product Management</h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Search products or brands..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="border border-[#DDD5CB] bg-white px-4 py-2.5 text-xs sm:w-72"
                />
                <button
                  onClick={() => {
                    setCurrentProduct({
                      name: "",
                      brand: BRANDS[0],
                      price: 350,
                      category: CATEGORIES[0].slug,
                      image: "/images/product-1.jpeg",
                      description: "",
                      fabric: "Premium Fabric",
                      sizes: ["XS", "S", "M", "L", "XL"],
                    });
                    setIsEditingProduct(true);
                  }}
                  className="px-6 py-2.5 bg-[#30251F] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#A47D57] transition-colors"
                >
                  + Add New Product
                </button>
              </div>
            </div>

            {/* ADD / EDIT PRODUCT FORM MODAL */}
            {isEditingProduct && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white border border-[#DDD5CB] max-w-[700px] w-full p-8 max-h-[90vh] overflow-y-auto shadow-xl">
                  <div className="flex justify-between items-start mb-6 border-b border-[#EDE7DF] pb-4">
                    <h3 className="font-serif text-3xl">
                      {currentProduct.id ? "Edit Product" : "Add New Product"}
                    </h3>
                    <button
                      onClick={() => setIsEditingProduct(false)}
                      className="w-8 h-8 rounded-full border border-[#DDD5CB] flex items-center justify-center hover:bg-[#FAF9F6]"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-5 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        Product Name *
                        <input
                          required
                          type="text"
                          value={currentProduct.name || ""}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                        />
                      </label>

                      <label className="block">
                        Brand *
                        <select
                          value={currentProduct.brand || BRANDS[0]}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, brand: e.target.value })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm bg-white"
                        >
                          {BRANDS.map((b) => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <label className="block">
                        Price (AED) *
                        <input
                          required
                          type="number"
                          value={currentProduct.price || 0}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, price: Number(e.target.value) })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                        />
                      </label>

                      <label className="block">
                        Old Price (AED)
                        <input
                          type="number"
                          value={currentProduct.oldPrice || ""}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, oldPrice: e.target.value ? Number(e.target.value) : undefined })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                        />
                      </label>

                      <label className="block">
                        Category *
                        <select
                          value={currentProduct.category || CATEGORIES[0].slug}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm bg-white"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.slug}>{c.label}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        Image URL or Upload *
                        <div className="flex gap-2 mt-1">
                          <input
                            required
                            type="text"
                            value={currentProduct.image || ""}
                            onChange={(e) => setCurrentProduct({ ...currentProduct, image: e.target.value })}
                            className="flex-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                            placeholder="/images/product-1.jpeg or URL"
                          />
                        </div>
                      </label>

                      <label className="block">
                        Upload Local Image File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="w-full mt-1 text-xs file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-[#30251F] file:text-white hover:file:bg-[#A47D57]"
                        />
                        {uploading && <p className="text-xs text-[#A47D57] mt-1">Uploading image...</p>}
                      </label>
                    </div>

                    {currentProduct.image && (
                      <div className="relative w-24 h-32 border border-[#DDD5CB] overflow-hidden bg-[#FAF9F6]">
                        <Image src={currentProduct.image} alt="Preview" fill className="object-cover" />
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        Badge (e.g. New Arrival, Bestseller)
                        <input
                          type="text"
                          value={currentProduct.badge || ""}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, badge: e.target.value })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                        />
                      </label>

                      <label className="block">
                        Fabric Details *
                        <input
                          required
                          type="text"
                          value={currentProduct.fabric || ""}
                          onChange={(e) => setCurrentProduct({ ...currentProduct, fabric: e.target.value })}
                          className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                        />
                      </label>
                    </div>

                    <label className="block">
                      Description *
                      <textarea
                        required
                        rows={3}
                        value={currentProduct.description || ""}
                        onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                        className="w-full mt-1 border border-[#DDD5CB] px-3 py-2 text-sm"
                      />
                    </label>

                    <div className="flex justify-end gap-3 pt-4 border-t border-[#EDE7DF]">
                      <button
                        type="button"
                        onClick={() => setIsEditingProduct(false)}
                        className="px-6 py-2.5 border border-[#DDD5CB] text-xs uppercase tracking-wider hover:bg-[#FAF9F6]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-2.5 bg-[#30251F] text-white text-xs uppercase tracking-wider hover:bg-[#A47D57] transition-colors"
                      >
                        {currentProduct.id ? "Update Product" : "Save Product"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* PRODUCTS TABLE */}
            <div className="bg-white border border-[#DDD5CB] p-6 sm:p-8">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EDE7DF] text-xs uppercase tracking-wider text-[#746B63]">
                      <th className="pb-3">Image</th>
                      <th className="pb-3">Product Name</th>
                      <th className="pb-3">Brand</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3">Price</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2ECE4]">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF9F6]">
                        <td className="py-3">
                          <div className="relative w-12 h-16 bg-[#EDE7DF] overflow-hidden">
                            <Image src={p.image} alt={p.name} fill className="object-cover" />
                          </div>
                        </td>
                        <td className="py-3 font-medium">
                          {p.name}
                          {p.badge && (
                            <span className="ml-2 px-2 py-0.5 bg-[#F5F1EB] text-[#A47D57] text-[10px] uppercase">
                              {p.badge}
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-xs text-[#746B63]">{p.brand}</td>
                        <td className="py-3 text-xs text-[#746B63] capitalize">{p.category}</td>
                        <td className="py-3 font-semibold">{formatPrice(p.price)}</td>
                        <td className="py-3 text-right space-x-3">
                          <button
                            onClick={() => {
                              setCurrentProduct(p);
                              setIsEditingProduct(true);
                            }}
                            className="text-xs uppercase tracking-wider text-[#A47D57] hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="text-xs uppercase tracking-wider text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* STORE CONTENT TAB */}
        {activeTab === "Content" && (
          <div className="space-y-8 max-w-3xl">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47D57] mb-2">HOMEPAGE & BRAND MESSAGING</p>
              <h2 className="font-serif text-4xl">Store Content Management</h2>
            </div>

            {contentSaved && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                Store content updated successfully! Changes are now live on the storefront.
              </div>
            )}

            <form onSubmit={handleSaveContent} className="bg-white border border-[#DDD5CB] p-8 space-y-6 text-sm">
              <label className="block">
                Hero Main Title *
                <input
                  required
                  type="text"
                  value={contentForm.heroTitle}
                  onChange={(e) => setContentForm({ ...contentForm, heroTitle: e.target.value })}
                  className="w-full mt-1 border border-[#DDD5CB] px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                Hero Subtitle / Description *
                <textarea
                  required
                  rows={3}
                  value={contentForm.heroSubtitle}
                  onChange={(e) => setContentForm({ ...contentForm, heroSubtitle: e.target.value })}
                  className="w-full mt-1 border border-[#DDD5CB] px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                Hero Image URL *
                <input
                  required
                  type="text"
                  value={contentForm.heroImage}
                  onChange={(e) => setContentForm({ ...contentForm, heroImage: e.target.value })}
                  className="w-full mt-1 border border-[#DDD5CB] px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                Top Announcement Banner Text *
                <input
                  required
                  type="text"
                  value={contentForm.bannerText}
                  onChange={(e) => setContentForm({ ...contentForm, bannerText: e.target.value })}
                  className="w-full mt-1 border border-[#DDD5CB] px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                Promotional Message *
                <input
                  required
                  type="text"
                  value={contentForm.promoMessage}
                  onChange={(e) => setContentForm({ ...contentForm, promoMessage: e.target.value })}
                  className="w-full mt-1 border border-[#DDD5CB] px-4 py-3 text-sm"
                />
              </label>

              <button
                type="submit"
                className="px-8 py-3 bg-[#30251F] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#A47D57] transition-colors"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
