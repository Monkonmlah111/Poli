"use client";
import { useState } from "react";
import { use } from "react";
import AdminGuard from "@/components/AdminGuard";
import AdminLayout from "@/components/AdminLayout";
import { Save, Send, Trash2, ArrowLeft } from "lucide-react";
import { NEWS } from "@/lib/data";
import Link from "next/link";

const CATEGORIES = ["Legislative", "Community", "Press Release", "Statement"];

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const existing = NEWS.find((n) => n.id === id);

  const [title, setTitle] = useState(existing?.title || "");
  const [category, setCategory] = useState(existing?.category || CATEGORIES[0]);
  const [body, setBody] = useState(existing?.body || "");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!existing) {
    return (
      <AdminGuard>
        <AdminLayout>
          <div className="text-center py-16">
            <div className="font-display text-xl font-bold mb-3" style={{ color: "#002868" }}>Post Not Found</div>
            <Link href="/admin/dashboard" className="text-sm font-semibold" style={{ color: "#BF0A30" }}>
              ← Back to Dashboard
            </Link>
          </div>
        </AdminLayout>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Link href="/admin/dashboard" className="p-2 rounded-lg transition-colors hover:opacity-70" style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868" }}>
                <ArrowLeft size={18} />
              </Link>
              <div>
                <h1 className="font-display text-2xl font-bold" style={{ color: "#002868" }}>Edit Post</h1>
                <p className="text-sm mt-0.5" style={{ color: "#5A5240" }}>Post ID: {id}</p>
              </div>
            </div>
            {saved && (
              <div className="text-sm font-semibold px-3 py-1.5 rounded-lg" style={{ backgroundColor: "#dcfce7", color: "#166534" }}>
                ✓ Changes saved
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>Post Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg text-base font-semibold outline-none focus:ring-2 focus:ring-blue-400"
                  style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                />
              </div>

              <div className="rounded-xl overflow-hidden" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <div className="px-4 py-2 border-b" style={{ borderColor: "rgba(0,40,104,0.08)", backgroundColor: "#f8f6f2" }}>
                  <span className="text-xs font-semibold" style={{ color: "#5A5240" }}>Content (HTML supported)</span>
                </div>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={18}
                  className="w-full p-5 text-sm outline-none resize-none font-mono"
                  style={{ color: "#1A1209", lineHeight: "1.7" }}
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm mb-4" style={{ color: "#002868" }}>Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={handleSave}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                  >
                    <Save size={15} /> Update Post
                  </button>
                  <Link
                    href={`/news/${existing.slug}`}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868", display: "flex" }}
                  >
                    <Send size={15} /> View Live
                  </Link>
                  <button
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "rgba(191,10,48,0.08)", color: "#BF0A30" }}
                  >
                    <Trash2 size={15} /> Delete Post
                  </button>
                </div>
              </div>

              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <label className="block text-sm font-semibold mb-3" style={{ color: "#002868" }}>Category</label>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={category === cat}
                        onChange={() => setCategory(cat)}
                        style={{ accentColor: "#002868" }}
                      />
                      <span className="text-sm" style={{ color: "#1A1209" }}>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(0,40,104,0.05)", border: "1px solid rgba(0,40,104,0.1)" }}>
                <div className="text-xs font-semibold mb-1" style={{ color: "#5A5240" }}>Published</div>
                <div className="text-sm font-medium" style={{ color: "#1A1209" }}>{existing.date}</div>
                <div className="text-xs mt-1" style={{ color: "#5A5240" }}>By {existing.author}</div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
