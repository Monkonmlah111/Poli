import type { Metadata } from "next";
import { GraduationCap, Heart, Building, Wheat, Users, Shield, FileText } from "lucide-react";
import { POLICY_ISSUES } from "@/lib/data";

export const metadata: Metadata = { title: "Policy Issues" };

const ICON_MAP: Record<string, React.ElementType> = {
  GraduationCap, Heart, Building, Wheat, Users, Shield,
};

export default function IssuesPage() {
  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>POLICY POSITIONS</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">Issues & Positions</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Representative Poure&apos;s legislative agenda is driven by the pressing needs of District 1 and all Liberians. Explore where he stands on the issues that matter most.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POLICY_ISSUES.map((issue) => {
            const Icon = ICON_MAP[issue.icon] || FileText;
            return (
              <div
                key={issue.id}
                className="rounded-xl overflow-hidden card-hover"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                {/* Card header */}
                <div
                  className="p-6"
                  style={{ background: `linear-gradient(135deg, ${issue.color}, ${issue.color}cc)` }}
                >
                  <Icon size={36} style={{ color: "#C9A84C" }} className="mb-3" />
                  <h2 className="font-display text-xl font-bold text-white">{issue.title}</h2>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#5A5240", lineHeight: "1.75" }}>
                    {issue.position}
                  </p>

                  {issue.bills.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#C9A84C" }}>
                        Related Legislation
                      </div>
                      <ul className="space-y-1">
                        {issue.bills.map((bill) => (
                          <li key={bill} className="flex items-start gap-2 text-xs" style={{ color: "#5A5240" }}>
                            <FileText size={12} className="mt-0.5 flex-shrink-0" style={{ color: "#002868" }} />
                            {bill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-12 rounded-2xl p-8 text-center"
          style={{ background: "linear-gradient(135deg, #002868, #001a44)", border: "2px solid rgba(201,168,76,0.3)" }}
        >
          <h3 className="font-display text-2xl font-bold text-white mb-3">Have a Policy Concern?</h3>
          <p className="mb-5" style={{ color: "rgba(249,245,238,0.8)" }}>
            Representative Poure wants to hear from his constituents. Share your thoughts on policy priorities for District 1.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:opacity-90"
            style={{ backgroundColor: "#C9A84C", color: "#002868" }}
          >
            Contact the Office
          </a>
        </div>
      </div>
    </div>
  );
}
