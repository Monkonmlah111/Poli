import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, FileText, Wrench, ChevronRight, Star } from "lucide-react";
import { NEWS, EVENTS } from "@/lib/data";

export default function HomePage() {
  const latestNews = NEWS.slice(0, 3);
  const upcomingEvents = EVENTS.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section
        className="relative min-h-[90vh] flex items-center"
        style={{ background: "linear-gradient(135deg, #001a44 0%, #002868 55%, #BF0A30 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }}
            >
              <Star size={12} fill="currentColor" />
              Official Office — District 1, River Gee County
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Hon. Alexander Poure
            </h1>
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: "48px", height: "3px", backgroundColor: "#C9A84C", flexShrink: 0 }} />
              <span className="font-medium text-lg" style={{ color: "#C9A84C" }}>
                Representative, District 1 · River Gee County
              </span>
            </div>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "rgba(249,245,238,0.85)" }}>
              Dedicated to building a stronger, more equitable Liberia through legislation that uplifts every citizen. Serving with integrity, transparency, and unwavering commitment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: "#BF0A30" }}
              >
                Request Constituent Help <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold transition-all hover:opacity-90"
                style={{ backgroundColor: "rgba(249,245,238,0.12)", color: "#F9F5EE", border: "1px solid rgba(249,245,238,0.3)" }}
              >
                Meet the Representative
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div
              className="relative w-72 h-96 rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: "3px solid #C9A84C" }}
            >
              {/* Full-bleed photo */}
              <Image
                src="/rep-photo.jpg"
                alt="Hon. Alexander Poure, Representative District 1"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Bottom gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(0,10,30,0.5) 65%, rgba(0,10,30,0.92) 100%)" }}
              />
              {/* Name / title */}
              <div className="absolute bottom-0 left-0 right-0 text-center pb-6 px-4">
                <div
                  className="w-10 h-0.5 mx-auto mb-3"
                  style={{ backgroundColor: "#C9A84C" }}
                />
                <p className="font-display text-white font-bold text-base leading-snug">Hon. Alexander Poure</p>
                <p className="text-xs mt-1 font-medium" style={{ color: "#C9A84C" }}>Representative · District 1</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(249,245,238,0.65)" }}>River Gee County, Liberia</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: "40px" }}>
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,40 L0,20 Q300,0 600,20 Q900,40 1200,20 L1200,40 Z" fill="#F9F5EE" />
          </svg>
        </div>
      </section>

      {/* QUICK STATS */}
      <section style={{ backgroundColor: "#F9F5EE" }}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "8+", label: "Bills Sponsored", color: "#002868" },
              { value: "5", label: "Bills Passed into Law", color: "#BF0A30" },
              { value: "2nd", label: "Term in Office", color: "#C9A84C" },
              { value: "50K+", label: "Constituents Served", color: "#002868" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-xl card-hover"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                <div className="font-display text-3xl md:text-4xl font-bold mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: "#5A5240" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section style={{ backgroundColor: "#002868" }}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: "/services", icon: Wrench, label: "Constituent Services", desc: "Get help with government services" },
              { href: "/news", icon: FileText, label: "News & Updates", desc: "Latest press releases & statements" },
              { href: "/issues", icon: Star, label: "Policy Issues", desc: "Where the Representative stands" },
              { href: "/events", icon: Calendar, label: "Events", desc: "Town halls & community meetings" },
            ].map(({ href, icon: Icon, label, desc }) => (
              <Link
                key={href}
                href={href}
                className="p-5 rounded-xl transition-all hover:opacity-90 block"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(201,168,76,0.2)" }}
              >
                <Icon size={28} style={{ color: "#C9A84C" }} className="mb-3" />
                <div className="font-semibold text-white text-sm mb-1">{label}</div>
                <div className="text-xs" style={{ color: "rgba(249,245,238,0.6)" }}>{desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section style={{ backgroundColor: "#F9F5EE" }}>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold section-heading" style={{ color: "#002868" }}>
              Latest News
            </h2>
            <Link href="/news" className="hidden sm:inline-flex items-center gap-1 font-medium text-sm" style={{ color: "#BF0A30" }}>
              All News <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {latestNews.map((post) => (
              <Link
                key={post.id}
                href={`/news/${post.slug}`}
                className="rounded-xl overflow-hidden card-hover block group"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                <div
                  className="h-44 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #002868, #003a94)" }}
                >
                  <FileText size={40} style={{ color: "rgba(201,168,76,0.6)" }} />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: "#002868", color: "#C9A84C" }}>
                      {post.category}
                    </span>
                    <span className="text-xs" style={{ color: "#5A5240" }}>{post.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base mb-2 leading-snug" style={{ color: "#1A1209" }}>
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "#5A5240" }}>{post.excerpt}</p>
                  <div className="mt-3 text-sm font-semibold flex items-center gap-1" style={{ color: "#BF0A30" }}>
                    Read More <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS STRIP */}
      <section style={{ backgroundColor: "#002868" }}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Upcoming Events</h2>
            <Link href="/events" className="font-medium text-sm flex items-center gap-1" style={{ color: "#C9A84C" }}>
              All Events <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {upcomingEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl p-5"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(201,168,76,0.2)" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-lg flex flex-col items-center justify-center text-center"
                    style={{ backgroundColor: "#C9A84C", color: "#002868" }}
                  >
                    <span className="font-display font-bold text-xl leading-none">{ev.date.split(" ")[1].replace(",", "")}</span>
                    <span className="text-xs font-bold uppercase">{ev.date.split(" ")[0].slice(0, 3)}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm leading-snug mb-1">{ev.title}</h3>
                    <div className="text-xs" style={{ color: "rgba(249,245,238,0.6)" }}>{ev.time}</div>
                    <div className="text-xs mt-0.5" style={{ color: "rgba(249,245,238,0.6)" }}>{ev.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: "linear-gradient(90deg, #BF0A30, #8c0722)" }}>
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Need Help? Our Office Is Here for You.
          </h2>
          <p className="text-base mb-6 max-w-xl mx-auto" style={{ color: "rgba(249,245,238,0.85)" }}>
            Whether you need help navigating government services, have a community concern, or want to share your voice — Representative Poure&apos;s office is ready to assist.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "white", color: "#BF0A30" }}
            >
              <Wrench size={16} /> Request Constituent Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.5)" }}
            >
              Contact the Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
