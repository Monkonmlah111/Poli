"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, Calendar, LogOut, Menu, X, PlusCircle, Upload,
} from "lucide-react";
import { useState } from "react";

const NAV = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/posts/new", icon: PlusCircle, label: "New Post" },
  { href: "/admin/media/upload", icon: Upload, label: "Upload Media" },
  { href: "/admin/events/new", icon: Calendar, label: "New Event" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem("admin_authenticated");
    router.push("/admin/login");
  };

  const sidebar = (
    <aside
      className="flex flex-col h-full"
      style={{ backgroundColor: "#001a44", borderRight: "1px solid rgba(201,168,76,0.2)", width: "240px" }}
    >
      {/* Logo */}
      <div className="p-5 border-b" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: "#C9A84C", color: "#002868", fontFamily: "'Playfair Display', serif" }}
          >
            LR
          </div>
          <div>
            <div className="font-display font-bold text-white text-sm">Admin Portal</div>
            <div className="text-xs" style={{ color: "#C9A84C" }}>Rep. Poure Office</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={
                active
                  ? { backgroundColor: "rgba(201,168,76,0.15)", color: "#C9A84C" }
                  : { color: "rgba(249,245,238,0.75)" }
              }
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t" style={{ borderColor: "rgba(201,168,76,0.2)" }}>
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors mb-1"
          style={{ color: "rgba(249,245,238,0.6)" }}
        >
          ← Back to Public Site
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
          style={{ color: "#BF0A30" }}
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "#F9F5EE" }}>
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-shrink-0" style={{ width: "240px" }}>
        {sidebar}
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0" style={{ width: "240px" }}>
            {sidebar}
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-4 py-3 flex-shrink-0 md:hidden"
          style={{ backgroundColor: "#001a44", borderBottom: "1px solid rgba(201,168,76,0.2)" }}
        >
          <button onClick={() => setSidebarOpen(true)} style={{ color: "#C9A84C" }}>
            <Menu size={22} />
          </button>
          <span className="font-display font-bold text-white text-sm">Admin Dashboard</span>
          <button onClick={handleLogout} style={{ color: "#BF0A30" }}>
            <LogOut size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
