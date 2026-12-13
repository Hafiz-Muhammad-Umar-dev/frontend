const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://impression-eight.vercel.app/api";
async function fetchAPI(endpoint: string, options?: RequestInit) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });
    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`Backend fetch failed for ${endpoint}:`, err);
    return null;
  }
}

export async function apiGetCategories() {
  return fetchAPI("/categories");
}

export async function apiGetProducts(params?: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return fetchAPI(`/products${query ? `?${query}` : ""}`);
}

export async function apiGetProduct(slug: string) {
  return fetchAPI(`/products/${slug}`);
}

export async function apiGetHome() {
  return fetchAPI("/home");
}

export async function apiGetShippingMethods(emirate: string) {
  return fetchAPI(`/shipping-methods?emirate=${encodeURIComponent(emirate)}`);
}

export async function apiPostQuote(data: { items: Array<{ variant_id: number; quantity: number }>; coupon?: string; emirate: string; shipping_method_id: number }) {
  return fetchAPI("/quote", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function apiPlaceOrder(data: any) {
  return fetchAPI("/orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
