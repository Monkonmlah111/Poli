import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Briefcase, Heart } from "lucide-react";
import { REP } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      {/* Page header */}
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>ABOUT THE REPRESENTATIVE</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">{REP.name}</h1>
          <p className="text-base" style={{ color: "rgba(249,245,238,0.75)" }}>{REP.title} · {REP.district}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Photo card */}
            <div className="rounded-2xl overflow-hidden shadow-lg" style={{ border: "3px solid #C9A84C" }}>
              <div
                className="h-72 flex items-end justify-center"
                style={{ background: "linear-gradient(to bottom, #002868, #001a44)" }}
              >
                <div className="text-center pb-8 px-4">
                  <Image
                    src="/rep-photo.jpg"
                    alt="Hon. Alexander Poure"
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
                    style={{ border: "3px solid #C9A84C" }}
                  />
                  <p className="font-display font-bold text-white text-base">{REP.name}</p>
                  <p className="text-sm mt-1" style={{ color: "#C9A84C" }}>{REP.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(249,245,238,0.7)" }}>{REP.district}</p>
                </div>
              </div>
              <div className="p-4" style={{ backgroundColor: "#002868" }}>
                <div className="text-xs font-semibold mb-1" style={{ color: "rgba(249,245,238,0.6)" }}>PARTY AFFILIATION</div>
                <div className="text-white font-semibold">{REP.party}</div>
              </div>
            </div>

            {/* Values */}
            <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h3 className="font-display font-bold mb-4" style={{ color: "#002868", borderBottom: "2px solid #C9A84C", paddingBottom: "8px" }}>Core Values</h3>
              <ul className="space-y-2">
                {REP.values.map((v) => (
                  <li key={v} className="flex items-center gap-2 text-sm font-medium" style={{ color: "#1A1209" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#C9A84C", flexShrink: 0, display: "inline-block" }} />
                    {v}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Quick */}
            <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h3 className="font-display font-bold mb-4" style={{ color: "#002868", borderBottom: "2px solid #C9A84C", paddingBottom: "8px" }}>Contact</h3>
              <div className="space-y-2 text-sm" style={{ color: "#5A5240" }}>
                <div>📍 {REP.contact.capitol}</div>
                <div>📞 {REP.contact.phone}</div>
                <div>✉️ {REP.contact.email}</div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            <div className="rounded-xl p-7" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h2 className="font-display text-2xl font-bold mb-5 section-heading" style={{ color: "#002868" }}>Biography</h2>
              <p className="leading-relaxed text-base" style={{ color: "#1A1209", lineHeight: "1.8" }}>{REP.bio}</p>
              <p className="leading-relaxed text-base mt-4" style={{ color: "#1A1209", lineHeight: "1.8" }}>
                Since being first elected in 2018, Representative Poure has earned a reputation as a tireless advocate for the underserved communities of River Gee County. He sits on the House Committees on Education, Health, and Public Infrastructure, and has been recognized by the National Legislature as one of the most productive members in terms of legislation introduced and passed.
              </p>
              <p className="leading-relaxed text-base mt-4" style={{ color: "#1A1209", lineHeight: "1.8" }}>
                Born and raised in Fish Town, Representative Poure understands firsthand the challenges facing rural Liberians. His legislative agenda reflects a deep commitment to closing the gap between urban and rural access to quality public services.
              </p>
            </div>

            {/* Education */}
            <div className="rounded-xl p-7" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h2 className="font-display text-2xl font-bold mb-5 flex items-center gap-2 section-heading" style={{ color: "#002868" }}>
                <GraduationCap size={24} style={{ color: "#C9A84C" }} />
                Education
              </h2>
              <div className="space-y-4">
                {REP.education.map((edu, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className="flex-shrink-0 w-14 text-center"
                    >
                      <span
                        className="inline-block text-xs font-bold px-2 py-1 rounded"
                        style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                      >
                        {edu.year}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-base" style={{ color: "#1A1209" }}>{edu.degree}</div>
                      <div className="text-sm mt-0.5" style={{ color: "#5A5240" }}>{edu.school}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Career */}
            <div className="rounded-xl p-7" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "1px solid rgba(0,40,104,0.08)" }}>
              <h2 className="font-display text-2xl font-bold mb-5 flex items-center gap-2 section-heading" style={{ color: "#002868" }}>
                <Briefcase size={24} style={{ color: "#C9A84C" }} />
                Career Timeline
              </h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5" style={{ backgroundColor: "#C9A84C", opacity: 0.4 }} />
                <div className="space-y-6 pl-10">
                  {REP.career.map((item, i) => (
                    <div key={i} className="relative">
                      <div
                        className="absolute -left-6 top-1 w-3 h-3 rounded-full"
                        style={{ backgroundColor: i === 0 ? "#C9A84C" : "#002868", border: "2px solid #C9A84C" }}
                      />
                      <div className="text-xs font-semibold mb-0.5" style={{ color: "#C9A84C" }}>{item.year}</div>
                      <div className="font-semibold" style={{ color: "#1A1209" }}>{item.role}</div>
                      <div className="text-sm mt-0.5" style={{ color: "#5A5240" }}>{item.org}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Community */}
            <div
              className="rounded-xl p-7"
              style={{ background: "linear-gradient(135deg, #002868, #001a44)", border: "2px solid rgba(201,168,76,0.3)" }}
            >
              <h2 className="font-display text-2xl font-bold mb-4 text-white flex items-center gap-2">
                <Heart size={22} style={{ color: "#C9A84C" }} />
                Community Ties
              </h2>
              <p className="leading-relaxed" style={{ color: "rgba(249,245,238,0.85)" }}>
                Beyond legislation, Representative Poure remains deeply connected to the communities of River Gee County. He regularly hosts town halls, participates in community clean-up initiatives, and personally oversees the distribution of district development funds to ensure resources reach those who need them most.
              </p>
              <p className="leading-relaxed mt-4" style={{ color: "rgba(249,245,238,0.85)" }}>
                He is a member of the Fish Town Development Association, a patron of the River Gee County Sports Federation, and actively supports local churches and mosques in building community resilience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
