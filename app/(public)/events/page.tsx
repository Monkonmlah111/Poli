"use client";
import { useState } from "react";
import { Calendar, List, Clock, MapPin } from "lucide-react";
import { EVENTS } from "@/lib/data";

export default function EventsPage() {
  const [view, setView] = useState<"list" | "grid">("grid");

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>EVENTS & ENGAGEMENTS</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">Upcoming Events</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Join Representative Poure at town halls, community meetings, public hearings, and official events across District 1 and Liberia.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* View toggle */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-sm font-semibold" style={{ color: "#5A5240" }}>
            {EVENTS.length} upcoming events
          </div>
          <div className="flex gap-1 p-1 rounded-lg" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.1)" }}>
            <button
              onClick={() => setView("grid")}
              className="px-4 py-1.5 rounded text-sm font-semibold flex items-center gap-1.5 transition-all"
              style={view === "grid" ? { backgroundColor: "#002868", color: "#C9A84C" } : { color: "#5A5240" }}
            >
              <Calendar size={14} /> Grid
            </button>
            <button
              onClick={() => setView("list")}
              className="px-4 py-1.5 rounded text-sm font-semibold flex items-center gap-1.5 transition-all"
              style={view === "list" ? { backgroundColor: "#002868", color: "#C9A84C" } : { color: "#5A5240" }}
            >
              <List size={14} /> List
            </button>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl overflow-hidden card-hover"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                {/* Date banner */}
                <div
                  className="px-5 py-4 flex items-center gap-4"
                  style={{ background: "linear-gradient(135deg, #002868, #003a94)" }}
                >
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-lg flex flex-col items-center justify-center"
                    style={{ backgroundColor: "#C9A84C", color: "#002868" }}
                  >
                    <span className="font-display font-bold text-2xl leading-none">{ev.date.split(" ")[1].replace(",", "")}</span>
                    <span className="text-xs font-bold uppercase">{ev.date.split(" ")[0].slice(0, 3)}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm leading-snug">{ev.title}</div>
                    <div className="text-xs mt-1" style={{ color: "rgba(201,168,76,0.8)" }}>{ev.date.split(" ")[2]} {ev.date.split(" ")[0]}</div>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#5A5240" }}>
                    <Clock size={14} style={{ color: "#C9A84C", flexShrink: 0 }} /> {ev.time}
                  </div>
                  <div className="flex items-start gap-2 text-sm" style={{ color: "#5A5240" }}>
                    <MapPin size={14} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "2px" }} /> {ev.location}
                  </div>
                  <p className="text-sm leading-relaxed pt-1" style={{ color: "#5A5240" }}>{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl flex gap-0 overflow-hidden card-hover"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                <div
                  className="flex-shrink-0 w-20 flex flex-col items-center justify-center text-center px-2 py-4"
                  style={{ backgroundColor: "#002868" }}
                >
                  <span className="font-display font-bold text-2xl leading-none" style={{ color: "#C9A84C" }}>
                    {ev.date.split(" ")[1].replace(",", "")}
                  </span>
                  <span className="text-xs font-bold uppercase text-white">{ev.date.split(" ")[0].slice(0, 3)}</span>
                  <span className="text-xs mt-1" style={{ color: "rgba(249,245,238,0.6)" }}>{ev.date.split(" ")[2]}</span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-display font-bold text-base mb-2" style={{ color: "#1A1209" }}>{ev.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm mb-2" style={{ color: "#5A5240" }}>
                    <span className="flex items-center gap-1"><Clock size={13} style={{ color: "#C9A84C" }} /> {ev.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={13} style={{ color: "#C9A84C" }} /> {ev.location}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#5A5240" }}>{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
