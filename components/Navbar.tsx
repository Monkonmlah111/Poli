"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/issues", label: "Issues" },
  { href: "/legislation", label: "Legislation" },
  { href: "/news", label: "News" },
  { href: "/media", label: "Media" },
  { href: "/services", label: "Services" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50" style={{ backgroundColor: "#002868", borderBottom: "3px solid #C9A84C" }}>
      {/* Top strip */}
      <div style={{ backgroundColor: "#001a44", borderBottom: "1px solid rgba(201,168,76,0.3)" }}>
        <div className="max-w-7xl mx-auto px-4 py-1 flex justify-between items-center">
          <span className="text-xs font-body" style={{ color: "rgba(249,245,238,0.7)" }}>
            Republic of Liberia — House of Representatives
          </span>
          <Link
            href="/admin/login"
            className="text-xs font-body transition-colors hover:text-white"
            style={{ color: "#C9A84C" }}
          >
            Staff Login
          </Link>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 flex-shrink-0"
              style={{ backgroundColor: "#C9A84C", borderColor: "#F9F5EE", color: "#002868", fontFamily: "'Playfair Display', serif" }}
            >
              LR
            </div>
            <div>
              <div className="font-display font-bold text-white text-sm leading-tight">Hon. Alexander Poure</div>
              <div className="text-xs leading-tight" style={{ color: "#C9A84C" }}>District 1 · River Gee County</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm font-body font-medium transition-colors rounded inline-block"
                    style={{
                      color: active ? "#C9A84C" : "rgba(249,245,238,0.9)",
                      borderBottom: active ? "2px solid #C9A84C" : "2px solid transparent",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(249,245,238,0.9)";
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="hidden md:inline-flex items-center gap-1 px-4 py-2 text-sm font-body font-semibold rounded transition-colors"
              style={{ backgroundColor: "#BF0A30", color: "#F9F5EE" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#8c0722")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#BF0A30")}
            >
              Request Help
            </Link>
            <button
              className="lg:hidden p-2 rounded"
              style={{ color: "#F9F5EE" }}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            className="lg:hidden py-4 border-t"
            style={{ borderColor: "rgba(201,168,76,0.3)" }}
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-2 py-3 text-sm font-body font-medium border-b transition-colors"
                  style={{
                    color: active ? "#C9A84C" : "rgba(249,245,238,0.9)",
                    borderColor: "rgba(201,168,76,0.15)",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="mt-3 block text-center px-4 py-2 text-sm font-body font-semibold rounded"
              style={{ backgroundColor: "#BF0A30", color: "#F9F5EE" }}
            >
              Request Constituent Help
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
