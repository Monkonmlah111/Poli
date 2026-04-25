"use client";
import { useState } from "react";
import { FileText, Award, Wrench, Scale, GraduationCap, Briefcase, ChevronDown, ChevronUp, CheckCircle } from "lucide-react";
import { SERVICES } from "@/lib/data";

const ICON_MAP: Record<string, React.ElementType> = {
  FileText, Award, Wrench, Scale, GraduationCap, Briefcase,
};

const FAQS = [
  { q: "Who is eligible for constituent services?", a: "Any resident of District 1, River Gee County is eligible to request assistance from the office of Representative Poure. Some services may be extended to other Liberian citizens on a case-by-case basis." },
  { q: "How long does it take to receive a response?", a: "Our office aims to respond to all requests within 3–5 business days. Complex casework matters may take longer depending on the agencies involved." },
  { q: "Is there a fee for constituent services?", a: "No. All constituent services provided by the office of Representative Poure are completely free of charge." },
  { q: "Can I visit the office in person?", a: "Yes. Our district office in Fish Town is open Monday through Friday, 8:00 AM to 5:00 PM. The Capitol Hill office in Monrovia is also available by appointment." },
  { q: "What documents should I bring for casework assistance?", a: "Bring any relevant identity documents (national ID, passport), and any correspondence or paperwork related to your issue. Our staff will guide you through the process." },
];

const ISSUE_TYPES = [
  "Select an issue type",
  "Education / School Enrollment",
  "Healthcare / Hospital Services",
  "Infrastructure / Roads",
  "Government Documents / ID",
  "Business Registration",
  "Legal Aid Referral",
  "Youth & Vocational Training",
  "Women's Empowerment",
  "Other",
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formState, setFormState] = useState({ name: "", phone: "", county: "", issueType: ISSUE_TYPES[0], message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>CONSTITUENT SERVICES</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">How We Can Help You</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Our office is dedicated to serving every resident of District 1. From navigating government agencies to legal aid referrals, we are here for you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((svc) => {
            const Icon = ICON_MAP[svc.icon] || FileText;
            return (
              <div
                key={svc.title}
                className="rounded-xl p-6 card-hover"
                style={{ backgroundColor: "white", border: "2px solid transparent", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: "rgba(0,40,104,0.08)" }}
                >
                  <Icon size={24} style={{ color: "#002868" }} />
                </div>
                <h3 className="font-display font-bold text-base mb-2" style={{ color: "#002868" }}>{svc.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5A5240" }}>{svc.description}</p>
              </div>
            );
          })}
        </div>

        {/* Request form + FAQ */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 4px 24px rgba(0,40,104,0.1)", border: "2px solid rgba(201,168,76,0.2)" }}>
            <div style={{ backgroundColor: "#002868", padding: "24px" }}>
              <h2 className="font-display text-2xl font-bold text-white">Submit a Request</h2>
              <p className="text-sm mt-1" style={{ color: "rgba(249,245,238,0.75)" }}>Fill out the form below and our team will contact you within 3–5 business days.</p>
            </div>
            <div className="p-7" style={{ backgroundColor: "white" }}>
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "#166534" }} />
                  <h3 className="font-display font-bold text-xl mb-2" style={{ color: "#002868" }}>Request Received!</h3>
                  <p className="text-sm" style={{ color: "#5A5240" }}>Thank you for contacting our office. A staff member will follow up with you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold" style={{ color: "#BF0A30" }}>
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+231 xxx xxx xxx"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>County / District</label>
                    <input
                      type="text"
                      placeholder="e.g. River Gee County, District 1"
                      value={formState.county}
                      onChange={(e) => setFormState({ ...formState, county: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Issue Type *</label>
                    <select
                      required
                      value={formState.issueType}
                      onChange={(e) => setFormState({ ...formState, issueType: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    >
                      {ISSUE_TYPES.map((t) => <option key={t} value={t} disabled={t === ISSUE_TYPES[0]}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1" style={{ color: "#1A1209" }}>Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your issue or request in detail…"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                      style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg font-semibold text-white text-sm transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#BF0A30" }}
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6 section-heading" style={{ color: "#002868" }}>Frequently Asked Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden"
                  style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}
                >
                  <button
                    className="w-full flex items-center justify-between p-5 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-sm pr-4" style={{ color: "#1A1209" }}>{faq.q}</span>
                    {openFaq === i ? (
                      <ChevronUp size={18} className="flex-shrink-0" style={{ color: "#C9A84C" }} />
                    ) : (
                      <ChevronDown size={18} className="flex-shrink-0" style={{ color: "#5A5240" }} />
                    )}
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "#5A5240" }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
