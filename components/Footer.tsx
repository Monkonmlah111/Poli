"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Share2, Camera, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#001a44", color: "#F9F5EE" }}>
      {/* Gold top border */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold border-2 flex-shrink-0"
                style={{ backgroundColor: "#C9A84C", borderColor: "#F9F5EE", color: "#002868", fontFamily: "'Playfair Display', serif" }}
              >
                LR
              </div>
              <div>
                <div className="font-display font-bold text-white text-base leading-tight">Hon. Alexander Poure</div>
                <div className="text-xs leading-tight" style={{ color: "#C9A84C" }}>Representative, District 1</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(249,245,238,0.7)" }}>
              Serving the people of River Gee County with integrity, dedication, and unwavering commitment to inclusive development.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Globe, label: "Facebook", href: "#" },
                { icon: Share2, label: "Twitter", href: "#" },
                { icon: Camera, label: "Instagram", href: "#" },
                { icon: Play, label: "YouTube", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "rgba(201,168,76,0.15)", color: "#C9A84C" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#C9A84C")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(201,168,76,0.15)")}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-base" style={{ borderBottom: "2px solid #C9A84C", paddingBottom: "8px", display: "inline-block" }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "About the Representative" },
                { href: "/legislation", label: "Legislative Record" },
                { href: "/news", label: "News & Press Releases" },
                { href: "/issues", label: "Policy Positions" },
                { href: "/services", label: "Constituent Services" },
                { href: "/contact", label: "Contact Office" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors"
                    style={{ color: "rgba(249,245,238,0.7)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(249,245,238,0.7)")}
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-base" style={{ borderBottom: "2px solid #C9A84C", paddingBottom: "8px", display: "inline-block" }}>
              Capitol Office
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
                <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                Capitol Building, Capitol Hill, Monrovia, Liberia
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
                <Phone size={16} className="flex-shrink-0" style={{ color: "#C9A84C" }} />
                +231 770 123 456
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
                <Mail size={16} className="flex-shrink-0" style={{ color: "#C9A84C" }} />
                rep.poure@legislature.gov.lr
              </li>
            </ul>
          </div>

          {/* District Office */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-base" style={{ borderBottom: "2px solid #C9A84C", paddingBottom: "8px", display: "inline-block" }}>
              District Office
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
                <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                Fish Town, River Gee County, Liberia
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
                <Phone size={16} className="flex-shrink-0" style={{ color: "#C9A84C" }} />
                +231 770 123 457
              </li>
            </ul>
            <div className="mt-4 p-3 rounded text-xs" style={{ backgroundColor: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", color: "rgba(249,245,238,0.7)" }}>
              <strong style={{ color: "#C9A84C" }}>Office Hours</strong><br />
              Mon–Fri: 8:00 AM – 5:00 PM (WAT)
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(201,168,76,0.2)" }}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs" style={{ color: "rgba(249,245,238,0.5)" }}>
          <span>© {new Date().getFullYear()} Office of Representative Alexander Poure. All rights reserved.</span>
          <span>Republic of Liberia · House of Representatives</span>
        </div>
      </div>
    </footer>
  );
}
