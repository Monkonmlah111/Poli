"use client";
import { useState } from "react";
import Link from "next/link";
import { FileText, ChevronRight, Search } from "lucide-react";
import { NEWS } from "@/lib/data";

const CATEGORIES = ["All", "Legislative", "Community", "Press Release", "Statement"];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = NEWS.filter((n) => {
    const matchCat = activeCategory === "All" || n.category === activeCategory;
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>NEWSROOM</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">News & Press Releases</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Stay informed with the latest updates, press releases, statements, and community news from the office of Representative Alexander Poure.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#5A5240" }} />
            <input
              type="text"
              placeholder="Search news…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
              style={{ backgroundColor: "white", border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setPage(1); }}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={
                  activeCategory === cat
                    ? { backgroundColor: "#002868", color: "#C9A84C" }
                    : { backgroundColor: "white", color: "#5A5240", border: "1px solid rgba(0,40,104,0.2)" }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.length === 0 ? (
            <div className="col-span-3 text-center py-16 text-sm" style={{ color: "#5A5240" }}>No articles found.</div>
          ) : (
            paginated.map((post) => (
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
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded"
                      style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs" style={{ color: "#5A5240" }}>{post.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base mb-2 leading-snug" style={{ color: "#1A1209" }}>
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "#5A5240" }}>{post.excerpt}</p>
                  <div className="mt-4 text-sm font-semibold flex items-center gap-1" style={{ color: "#BF0A30" }}>
                    Read More <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-9 h-9 rounded-lg text-sm font-semibold transition-all"
                style={
                  p === page
                    ? { backgroundColor: "#002868", color: "#C9A84C" }
                    : { backgroundColor: "white", color: "#5A5240", border: "1px solid rgba(0,40,104,0.2)" }
                }
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
