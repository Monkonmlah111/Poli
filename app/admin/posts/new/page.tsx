"use client";
import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import AdminLayout from "@/components/AdminLayout";
import { Save, Send, Clock, Eye, Upload, Bold, Italic, List, Heading2 } from "lucide-react";

const CATEGORIES = ["Legislative", "Community", "Press Release", "Statement"];

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function NewPostPage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [body, setBody] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [metaKeywords, setMetaKeywords] = useState("");
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setSlug(slugify(val));
  };

  const handleAction = (action: "publish" | "draft" | "schedule") => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const insertFormatting = (tag: string) => {
    const start = `<${tag}>`;
    const end = `</${tag}>`;
    setBody((prev) => prev + `${start}Selected text${end}`);
  };

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold" style={{ color: "#002868" }}>Create New Post</h1>
              <p className="text-sm mt-0.5" style={{ color: "#5A5240" }}>Write and publish a news article or press release.</p>
            </div>
            {saved && (
              <div className="text-sm font-semibold px-3 py-1.5 rounded-lg" style={{ backgroundColor: "#dcfce7", color: "#166534", border: "1px solid #86efac" }}>
                ✓ Saved successfully
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Editor */}
            <div className="lg:col-span-2 space-y-5">
              {/* Title */}
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>Post Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Enter a compelling headline…"
                  className="w-full px-4 py-3 rounded-lg text-base font-semibold outline-none focus:ring-2 focus:ring-blue-400"
                  style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                />
                {slug && (
                  <div className="mt-2 text-xs" style={{ color: "#5A5240" }}>
                    Slug: <span className="font-mono" style={{ color: "#002868" }}>{slug}</span>
                  </div>
                )}
              </div>

              {/* Rich Text Editor */}
              <div className="rounded-xl overflow-hidden" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <div className="px-4 py-2 border-b flex items-center gap-1 flex-wrap" style={{ borderColor: "rgba(0,40,104,0.08)", backgroundColor: "#f8f6f2" }}>
                  {[
                    { icon: Bold, action: () => insertFormatting("strong"), label: "Bold" },
                    { icon: Italic, action: () => insertFormatting("em"), label: "Italic" },
                    { icon: Heading2, action: () => insertFormatting("h2"), label: "Heading" },
                    { icon: List, action: () => setBody((p) => p + "\n<ul>\n<li>Item</li>\n</ul>"), label: "List" },
                  ].map(({ icon: Icon, action, label }) => (
                    <button
                      key={label}
                      onClick={action}
                      title={label}
                      className="p-1.5 rounded text-sm transition-colors hover:bg-gray-200"
                      style={{ color: "#5A5240" }}
                    >
                      <Icon size={16} />
                    </button>
                  ))}
                  <button
                    onClick={() => setPreview(!preview)}
                    className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold transition-colors"
                    style={preview ? { backgroundColor: "#002868", color: "#C9A84C" } : { backgroundColor: "rgba(0,40,104,0.1)", color: "#002868" }}
                  >
                    <Eye size={13} /> {preview ? "Edit" : "Preview"}
                  </button>
                </div>
                {preview ? (
                  <div
                    className="p-5 prose-liberia min-h-48"
                    dangerouslySetInnerHTML={{ __html: body || "<p><em>Nothing to preview yet.</em></p>" }}
                  />
                ) : (
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your article content here. You can use HTML tags or the formatting toolbar above…"
                    rows={16}
                    className="w-full p-5 text-sm outline-none resize-none font-mono"
                    style={{ color: "#1A1209", lineHeight: "1.7" }}
                  />
                )}
              </div>

              {/* SEO */}
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm mb-4" style={{ color: "#002868" }}>SEO Settings</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#5A5240" }}>Meta Description</label>
                    <textarea
                      rows={2}
                      value={metaDesc}
                      onChange={(e) => setMetaDesc(e.target.value)}
                      placeholder="Brief description for search engines (150–160 characters)…"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                    <div className="text-xs mt-0.5 text-right" style={{ color: metaDesc.length > 160 ? "#dc2626" : "#5A5240" }}>
                      {metaDesc.length}/160
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#5A5240" }}>Keywords</label>
                    <input
                      type="text"
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                      placeholder="education, Liberia, legislation, River Gee…"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Publish */}
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm mb-4" style={{ color: "#002868" }}>Publish</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleAction("publish")}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                  >
                    <Send size={15} /> Publish Now
                  </button>
                  <button
                    onClick={() => handleAction("draft")}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868" }}
                  >
                    <Save size={15} /> Save as Draft
                  </button>
                  <button
                    onClick={() => handleAction("schedule")}
                    className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "#a07c2a", border: "1px solid rgba(201,168,76,0.3)" }}
                  >
                    <Clock size={15} /> Schedule
                  </button>
                </div>
              </div>

              {/* Category */}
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

              {/* Featured Image */}
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm mb-3" style={{ color: "#002868" }}>Featured Image</h3>
                <label
                  className="flex flex-col items-center gap-2 p-5 rounded-lg border-2 border-dashed cursor-pointer transition-colors hover:border-blue-400"
                  style={{ borderColor: "rgba(0,40,104,0.2)", color: "#5A5240" }}
                >
                  <Upload size={24} />
                  <span className="text-xs text-center">Click to upload or drag & drop<br />PNG, JPG up to 5MB</span>
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
