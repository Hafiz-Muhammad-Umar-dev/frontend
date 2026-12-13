import Link from "next/link";
export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <h1 className="font-serif text-5xl">Page not found</h1>
      <Link href="/shop" className="inline-block mt-6 editorial-link text-sm">Back to shop</Link>
    </div>
  );
}
