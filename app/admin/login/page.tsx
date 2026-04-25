"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";

const ADMIN_EMAIL = "admin@reppoure.gov.lr";
const ADMIN_PASSWORD = "Admin@2026";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_authenticated", "true");
      router.push("/admin/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(135deg, #001a44 0%, #002868 60%, #BF0A30 100%)" }}
    >
      {/* Pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4"
            style={{ backgroundColor: "#C9A84C", color: "#002868", fontFamily: "'Playfair Display', serif", boxShadow: "0 4px 20px rgba(201,168,76,0.4)" }}
          >
            LR
          </div>
          <h1 className="font-display text-2xl font-bold text-white">Staff Portal</h1>
          <p className="text-sm mt-1" style={{ color: "rgba(249,245,238,0.7)" }}>
            Office of Representative Alexander Poure
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)", border: "1px solid rgba(201,168,76,0.2)" }}>
          <div style={{ backgroundColor: "#C9A84C", padding: "14px 24px" }}>
            <div className="font-display font-bold text-center" style={{ color: "#002868" }}>SECURE SIGN IN</div>
          </div>
          <form onSubmit={handleLogin} className="p-8 space-y-5" style={{ backgroundColor: "white" }}>
            {error && (
              <div
                className="flex items-center gap-2 p-3 rounded-lg text-sm"
                style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626" }}
              >
                <AlertCircle size={16} className="flex-shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@reppoure.gov.lr"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                style={{ border: "1px solid rgba(0,40,104,0.25)", color: "#1A1209" }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-12 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ border: "1px solid rgba(0,40,104,0.25)", color: "#1A1209" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#5A5240" }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: "#002868" }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn size={16} /> Sign In to Dashboard
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <p className="text-xs" style={{ color: "#5A5240" }}>
                Demo credentials: admin@reppoure.gov.lr / Admin@2026
              </p>
            </div>
          </form>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: "rgba(249,245,238,0.5)" }}>
          Authorized personnel only. Unauthorized access is prohibited.
        </p>
      </div>
    </div>
  );
}
