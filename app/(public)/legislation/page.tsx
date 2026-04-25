"use client";
import type { Metadata } from "next";
import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { BILLS } from "@/lib/data";

export default function LegislationPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const statuses = ["All", "Passed", "Pending", "In Committee"];

  const filtered = BILLS.filter((b) => {
    const matchSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.description.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || b.status === filter;
    return matchSearch && matchFilter;
  });

  const statusStyle = (status: string) => {
    if (status === "Passed") return { backgroundColor: "#dcfce7", color: "#166534", border: "1px solid #86efac" };
    if (status === "Pending") return { backgroundColor: "#fef9c3", color: "#854d0e", border: "1px solid #fde047" };
    return { backgroundColor: "#dbeafe", color: "#1e40af", border: "1px solid #93c5fd" };
  };

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>LEGISLATIVE RECORD</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">Legislation</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            A complete record of bills sponsored and co-sponsored by Representative Poure in the Liberian House of Representatives.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Bills", value: BILLS.length, color: "#002868" },
            { label: "Passed into Law", value: BILLS.filter((b) => b.status === "Passed").length, color: "#166534" },
            { label: "In Progress", value: BILLS.filter((b) => b.status !== "Passed").length, color: "#1e40af" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-5 text-center" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}>
              <div className="font-display text-3xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-sm mt-1" style={{ color: "#5A5240" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#5A5240" }} />
            <input
              type="text"
              placeholder="Search bills by name, ID, or keyword…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
              style={{ backgroundColor: "white", border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={
                  filter === s
                    ? { backgroundColor: "#002868", color: "#C9A84C" }
                    : { backgroundColor: "white", color: "#5A5240", border: "1px solid rgba(0,40,104,0.2)" }
                }
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden" style={{ boxShadow: "0 2px 16px rgba(0,40,104,0.1)", border: "1px solid rgba(0,40,104,0.1)" }}>
          {/* Desktop table */}
          <table className="w-full hidden md:table">
            <thead>
              <tr style={{ backgroundColor: "#002868" }}>
                {["Bill ID", "Bill Name", "Status", "Date Introduced", "Description"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "#C9A84C" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-sm" style={{ color: "#5A5240" }}>
                    No bills match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((bill, i) => (
                  <tr
                    key={bill.id}
                    style={{ backgroundColor: i % 2 === 0 ? "white" : "#f8f6f0", borderBottom: "1px solid rgba(0,40,104,0.06)" }}
                  >
                    <td className="px-5 py-4 text-xs font-mono font-semibold" style={{ color: "#002868" }}>{bill.id}</td>
                    <td className="px-5 py-4 text-sm font-semibold" style={{ color: "#1A1209" }}>{bill.name}</td>
                    <td className="px-5 py-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={statusStyle(bill.status)}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: "#5A5240" }}>{bill.date}</td>
                    <td className="px-5 py-4 text-sm max-w-xs" style={{ color: "#5A5240" }}>{bill.description}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="md:hidden divide-y" style={{ borderColor: "rgba(0,40,104,0.08)" }}>
            {filtered.length === 0 ? (
              <div className="text-center py-10 text-sm" style={{ color: "#5A5240" }}>No bills match your search.</div>
            ) : (
              filtered.map((bill) => (
                <div key={bill.id} className="p-5 bg-white">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <span className="text-xs font-mono font-semibold" style={{ color: "#002868" }}>{bill.id}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={statusStyle(bill.status)}>
                      {bill.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1" style={{ color: "#1A1209" }}>{bill.name}</h3>
                  <p className="text-xs mb-1" style={{ color: "#5A5240" }}>{bill.date}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "#5A5240" }}>{bill.description}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
