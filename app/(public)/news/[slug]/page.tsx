import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Tag, Globe, Share2, Link2, FileText } from "lucide-react";
import { NEWS } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = NEWS.find((n) => n.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

export async function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = NEWS.find((n) => n.slug === slug);
  if (!post) notFound();

  const related = NEWS.filter((n) => n.id !== post.id && n.category === post.category).slice(0, 3);

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-4xl mx-auto px-4 py-14">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm mb-6 transition-colors hover:opacity-80" style={{ color: "#C9A84C" }}>
            <ArrowLeft size={16} /> Back to News
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: "#C9A84C", color: "#002868" }}>
              {post.category}
            </span>
          </div>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: "rgba(249,245,238,0.7)" }}>
            <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
            <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
            <div className="flex items-center gap-1 flex-wrap">
              <Tag size={14} />
              {post.tags.map((t) => (
                <span key={t} className="px-1.5 py-0.5 rounded text-xs" style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "#C9A84C" }}>
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Article body */}
          <div className="lg:col-span-2">
            {/* Featured image placeholder */}
            <div
              className="w-full h-64 rounded-xl mb-8 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #002868, #003a94)" }}
            >
              <FileText size={56} style={{ color: "rgba(201,168,76,0.5)" }} />
            </div>

            <div
              className="prose-liberia rounded-xl p-7"
              style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}
              dangerouslySetInnerHTML={{ __html: post.body }}
            />

            {/* Social share */}
            <div className="mt-6 p-5 rounded-xl flex items-center gap-4" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}>
              <span className="text-sm font-semibold" style={{ color: "#5A5240" }}>Share this article:</span>
              <div className="flex gap-3">
                {[
                  { icon: Globe, label: "Facebook", color: "#1877f2" },
                  { icon: Share2, label: "Twitter/X", color: "#1da1f2" },
                  { icon: Link2, label: "LinkedIn", color: "#0077b5" },
                ].map(({ icon: Icon, label, color }) => (
                  <button
                    key={label}
                    aria-label={`Share on ${label}`}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-opacity hover:opacity-80"
                    style={{ backgroundColor: color }}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Related */}
            {related.length > 0 && (
              <div className="rounded-xl p-5" style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)" }}>
                <h3 className="font-display font-bold mb-4 text-base" style={{ color: "#002868", borderBottom: "2px solid #C9A84C", paddingBottom: "8px" }}>
                  Related Articles
                </h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.id} href={`/news/${r.slug}`} className="block group">
                      <div className="text-xs font-semibold mb-0.5" style={{ color: "#C9A84C" }}>{r.date}</div>
                      <div className="text-sm font-semibold leading-snug group-hover:underline" style={{ color: "#1A1209" }}>
                        {r.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div
              className="rounded-xl p-5 text-center"
              style={{ background: "linear-gradient(135deg, #002868, #001a44)", border: "2px solid rgba(201,168,76,0.3)" }}
            >
              <h3 className="font-display font-bold text-white mb-2">Need Assistance?</h3>
              <p className="text-sm mb-4" style={{ color: "rgba(249,245,238,0.8)" }}>
                Our office is here to help District 1 constituents.
              </p>
              <Link
                href="/services"
                className="block w-full py-2 rounded text-sm font-semibold text-center transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#C9A84C", color: "#002868" }}
              >
                Request Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
