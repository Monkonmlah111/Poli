"use client";
import { MapPin, Phone, Mail, Clock, Globe, Share2, Camera, Play } from "lucide-react";
import { REP } from "@/lib/data";


export default function ContactPage() {
  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>GET IN TOUCH</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">Contact Our Office</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Reach out to the office of Representative Alexander Poure. We are here to serve the people of District 1, River Gee County.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Office Info */}
          <div className="space-y-6">
            {/* Capitol Office */}
            <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 2px 16px rgba(0,40,104,0.1)", border: "1px solid rgba(0,40,104,0.1)" }}>
              <div className="px-6 py-4" style={{ backgroundColor: "#002868" }}>
                <h2 className="font-display font-bold text-white">Capitol Hill Office</h2>
                <p className="text-xs mt-0.5" style={{ color: "rgba(201,168,76,0.8)" }}>Primary Legislative Office</p>
              </div>
              <div className="p-6 space-y-4" style={{ backgroundColor: "white" }}>
                <div className="flex items-start gap-3">
                  <MapPin size={18} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Address</div>
                    <div className="text-sm" style={{ color: "#5A5240" }}>{REP.contact.capitol}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Phone</div>
                    <a href={`tel:${REP.contact.phone}`} className="text-sm hover:underline" style={{ color: "#5A5240" }}>{REP.contact.phone}</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Email</div>
                    <a href={`mailto:${REP.contact.email}`} className="text-sm hover:underline" style={{ color: "#5A5240" }}>{REP.contact.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Office Hours</div>
                    <div className="text-sm" style={{ color: "#5A5240" }}>{REP.contact.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* District Office */}
            <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 2px 16px rgba(0,40,104,0.1)", border: "1px solid rgba(0,40,104,0.1)" }}>
              <div className="px-6 py-4" style={{ backgroundColor: "#BF0A30" }}>
                <h2 className="font-display font-bold text-white">District Office — River Gee County</h2>
                <p className="text-xs mt-0.5" style={{ color: "rgba(249,245,238,0.75)" }}>Constituency Service Office</p>
              </div>
              <div className="p-6 space-y-4" style={{ backgroundColor: "white" }}>
                <div className="flex items-start gap-3">
                  <MapPin size={18} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Address</div>
                    <div className="text-sm" style={{ color: "#5A5240" }}>{REP.contact.district}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: "#C9A84C", flexShrink: 0 }} />
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>Phone</div>
                    <a href="tel:+2317701234567" className="text-sm hover:underline" style={{ color: "#5A5240" }}>+231 770 123 457</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="rounded-xl p-6" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h3 className="font-display font-bold mb-4" style={{ color: "#002868", borderBottom: "2px solid #C9A84C", paddingBottom: "8px" }}>
                Follow on Social Media
              </h3>
              <div className="flex gap-4">
                {[
                  { icon: Globe, label: "Facebook", color: "#1877f2" },
                  { icon: Share2, label: "Twitter/X", color: "#1da1f2" },
                  { icon: Camera, label: "Instagram", color: "#e1306c" },
                  { icon: Play, label: "YouTube", color: "#ff0000" },
                ].map(({ icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex flex-col items-center gap-1 p-3 rounded-xl transition-opacity hover:opacity-80"
                    style={{ backgroundColor: `${color}18`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={22} style={{ color }} />
                    <span className="text-xs font-semibold" style={{ color: "#5A5240" }}>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map + Message Form */}
          <div className="space-y-6">
            {/* Map placeholder */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ height: "280px", background: "linear-gradient(135deg, #002868, #001a44)", border: "2px solid rgba(201,168,76,0.3)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <div className="text-center">
                <MapPin size={40} style={{ color: "#C9A84C", margin: "0 auto 12px" }} />
                <div className="font-display font-bold text-white">Capitol Hill, Monrovia</div>
                <div className="text-sm mt-1" style={{ color: "rgba(249,245,238,0.7)" }}>Republic of Liberia</div>
                <div className="mt-3 text-xs px-3 py-1 rounded inline-block" style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
                  Interactive map available at our offices
                </div>
              </div>
            </div>

            {/* Quick Message Form */}
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 4px 24px rgba(0,40,104,0.1)", border: "2px solid rgba(201,168,76,0.2)" }}>
              <div style={{ backgroundColor: "#002868", padding: "20px 24px" }}>
                <h2 className="font-display text-xl font-bold text-white">Send a Message</h2>
                <p className="text-xs mt-1" style={{ color: "rgba(249,245,238,0.7)" }}>For constituent service requests, use the <a href="/services" className="underline" style={{ color: "#C9A84C" }}>Services page</a>.</p>
              </div>
              <form className="p-6 space-y-4" style={{ backgroundColor: "white" }} onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Subject</label>
                  <input
                    type="text"
                    placeholder="Subject of your message"
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                    style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Message</label>
                  <textarea
                    rows={4}
                    placeholder="Your message…"
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-semibold text-white text-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#002868" }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
