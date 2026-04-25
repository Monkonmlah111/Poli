"use client";
import AdminGuard from "@/components/AdminGuard";
import AdminLayout from "@/components/AdminLayout";
import Link from "next/link";
import { FileText, Calendar, Users, PlusCircle, Upload, TrendingUp, Eye, Bell } from "lucide-react";
import { NEWS, EVENTS, BILLS } from "@/lib/data";

const RECENT_ACTIVITY = [
  { action: "New post published", detail: "Rep. Poure's Education Bill Passes Committee", time: "2 hours ago", type: "post" },
  { action: "Event created", detail: "District 1 Town Hall Meeting – April 28", time: "Yesterday", type: "event" },
  { action: "Media uploaded", detail: "5 photos from Health Clinic groundbreaking", time: "2 days ago", type: "media" },
  { action: "Constituent request", detail: "New request from Fish Town resident", time: "2 days ago", type: "request" },
  { action: "Post updated", detail: "Women's Empowerment Micro-Grant Launch", time: "3 days ago", type: "post" },
];

export default function DashboardPage() {
  const stats = [
    { label: "Total News Posts", value: NEWS.length, icon: FileText, color: "#002868", bg: "rgba(0,40,104,0.08)" },
    { label: "Pending Requests", value: 7, icon: Users, color: "#BF0A30", bg: "rgba(191,10,48,0.08)" },
    { label: "Upcoming Events", value: EVENTS.length, icon: Calendar, color: "#C9A84C", bg: "rgba(201,168,76,0.15)" },
    { label: "Active Bills", value: BILLS.filter(b => b.status !== "Passed").length, icon: TrendingUp, color: "#166534", bg: "rgba(22,101,52,0.08)" },
  ];

  return (
    <AdminGuard>
      <AdminLayout>
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-2xl font-bold" style={{ color: "#002868" }}>Dashboard</h1>
              <p className="text-sm mt-0.5" style={{ color: "#5A5240" }}>Welcome back, Admin. Here&apos;s what&apos;s happening.</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-lg" style={{ backgroundColor: "white", boxShadow: "0 1px 4px rgba(0,40,104,0.1)" }}>
                <Bell size={18} style={{ color: "#5A5240" }} />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: "#BF0A30" }} />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-5"
                style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.06)" }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.bg }}>
                    <s.icon size={20} style={{ color: s.color }} />
                  </div>
                </div>
                <div className="font-display text-3xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs mt-1" style={{ color: "#5A5240" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="font-display font-bold mb-4 text-base" style={{ color: "#002868" }}>Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { href: "/admin/posts/new", icon: PlusCircle, label: "New Post", color: "#002868" },
                { href: "/admin/media/upload", icon: Upload, label: "Upload Media", color: "#BF0A30" },
                { href: "/admin/events/new", icon: Calendar, label: "New Event", color: "#C9A84C" },
                { href: "/news", icon: Eye, label: "View Public Site", color: "#5A5240" },
              ].map(({ href, icon: Icon, label, color }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex flex-col items-center gap-2 p-5 rounded-xl text-center transition-all hover:opacity-80"
                  style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.06)" }}
                >
                  <Icon size={24} style={{ color }} />
                  <span className="text-sm font-semibold" style={{ color: "#1A1209" }}>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.06)" }}>
              <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm" style={{ color: "#002868" }}>Recent Activity</h3>
              </div>
              <div className="divide-y" style={{ borderColor: "rgba(0,40,104,0.06)" }}>
                {RECENT_ACTIVITY.map((item, i) => (
                  <div key={i} className="px-5 py-3 flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: item.type === "post" ? "#002868" : item.type === "event" ? "#C9A84C" : item.type === "media" ? "#BF0A30" : "#5A5240" }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium" style={{ color: "#1A1209" }}>{item.action}</div>
                      <div className="text-xs truncate" style={{ color: "#5A5240" }}>{item.detail}</div>
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: "#5A5240" }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.06)" }}>
              <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold text-sm" style={{ color: "#002868" }}>Recent Posts</h3>
                <Link href="/admin/posts/new" className="text-xs font-semibold" style={{ color: "#BF0A30" }}>+ New</Link>
              </div>
              <div className="divide-y" style={{ borderColor: "rgba(0,40,104,0.06)" }}>
                {NEWS.slice(0, 5).map((post) => (
                  <div key={post.id} className="px-5 py-3 flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate" style={{ color: "#1A1209" }}>{post.title}</div>
                      <div className="text-xs" style={{ color: "#5A5240" }}>{post.date} · {post.category}</div>
                    </div>
                    <Link
                      href={`/admin/posts/edit/${post.id}`}
                      className="text-xs font-semibold flex-shrink-0 transition-opacity hover:opacity-70"
                      style={{ color: "#002868" }}
                    >
                      Edit
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
