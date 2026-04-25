"use client";
import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import AdminLayout from "@/components/AdminLayout";
import { Save, Send, Calendar, Clock, MapPin, CheckCircle } from "lucide-react";

export default function NewEventPage() {
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    status: "draft" as "draft" | "published",
  });
  const [saved, setSaved] = useState(false);

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (status: "draft" | "published") => {
    setForm((f) => ({ ...f, status }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold" style={{ color: "#002868" }}>Create New Event</h1>
              <p className="text-sm mt-0.5" style={{ color: "#5A5240" }}>Add a town hall, community meeting, or official event.</p>
            </div>
            {saved && (
              <div className="flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-lg" style={{ backgroundColor: "#dcfce7", color: "#166534" }}>
                <CheckCircle size={16} /> Saved!
              </div>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 4px 24px rgba(0,40,104,0.1)", border: "1px solid rgba(0,40,104,0.08)" }}>
            <div style={{ backgroundColor: "#002868", padding: "16px 24px" }}>
              <div className="font-display font-bold text-white">Event Details</div>
            </div>
            <div className="p-7 space-y-5" style={{ backgroundColor: "white" }}>
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>Event Title *</label>
                <input
                  required
                  type="text"
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder="e.g. District 1 Town Hall Meeting"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                  style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1.5 flex items-center gap-1" style={{ color: "#1A1209" }}>
                    <Calendar size={14} style={{ color: "#C9A84C" }} /> Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => update("date", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                    style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 flex items-center gap-1" style={{ color: "#1A1209" }}>
                    <Clock size={14} style={{ color: "#C9A84C" }} /> Time *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                    placeholder="e.g. 10:00 AM – 1:00 PM"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                    style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold mb-1.5 flex items-center gap-1" style={{ color: "#1A1209" }}>
                  <MapPin size={14} style={{ color: "#C9A84C" }} /> Location *
                </label>
                <input
                  required
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="e.g. Fish Town City Hall, River Gee County"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                  style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#1A1209" }}>Description *</label>
                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Describe the event, its purpose, who should attend, and what to expect…"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                />
              </div>

              {/* Preview card */}
              {form.title && form.date && (
                <div
                  className="rounded-xl p-4"
                  style={{ backgroundColor: "rgba(0,40,104,0.04)", border: "1px solid rgba(0,40,104,0.12)" }}
                >
                  <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#C9A84C" }}>Preview</div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-center flex-shrink-0"
                      style={{ backgroundColor: "#C9A84C", color: "#002868" }}
                    >
                      <span className="font-display font-bold text-base leading-none">
                        {form.date ? new Date(form.date).getDate() : "—"}
                      </span>
                      <span className="text-xs font-bold uppercase">
                        {form.date ? new Date(form.date).toLocaleString("default", { month: "short" }) : ""}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>{form.title}</div>
                      {form.time && <div className="text-xs" style={{ color: "#5A5240" }}>{form.time}</div>}
                      {form.location && <div className="text-xs" style={{ color: "#5A5240" }}>{form.location}</div>}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => handleSubmit("published")}
                  className="flex-1 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                >
                  <Send size={15} /> Publish Event
                </button>
                <button
                  onClick={() => handleSubmit("draft")}
                  className="flex-1 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868" }}
                >
                  <Save size={15} /> Save as Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
