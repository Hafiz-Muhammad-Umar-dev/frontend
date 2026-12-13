"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      setError("An error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-6 py-12 text-[#30251F]">
      <div className="max-w-[420px] w-full bg-white border border-[#DDD5CB] p-8 sm:p-10 shadow-sm">
        <div className="text-center mb-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A47D57] mb-2">IMPRESSION ADMIN</p>
          <h1 className="font-serif text-3xl sm:text-4xl">Administration</h1>
          <p className="mt-2 text-xs text-[#746B63]">Secure access to store management</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#746B63] mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-[#DDD5CB] bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#30251F]"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#746B63] mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#DDD5CB] bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#30251F]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#30251F] text-white py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#A47D57] transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? "Authenticating..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#EDE7DF] text-center text-xs text-[#8B8178]">
          <p>Default credentials: <code className="bg-[#F5F1EB] px-1.5 py-0.5 font-mono">admin</code> / <code className="bg-[#F5F1EB] px-1.5 py-0.5 font-mono">admin1122</code></p>
        </div>
      </div>
    </div>
  );
}
