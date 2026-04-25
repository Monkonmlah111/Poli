"use client";
import { useState, useEffect } from "react";
import { ImageIcon, Video, X, ZoomIn } from "lucide-react";

interface StoredMedia {
  id: string;
  caption: string;
  altText: string;
  album: string;
  dataUrl: string | null;
  isVideo: boolean;
  uploadedAt: number;
}

const STATIC_PHOTOS = [
  { id: "s1", caption: "Rep. Poure addresses the House on the Education Bill", album: "Legislature", height: 400 },
  { id: "s2", caption: "Groundbreaking ceremony for Fish Town Health Clinic", album: "Community", height: 500 },
  { id: "s3", caption: "Youth Employment Forum, Fish Town City Hall", album: "Community", height: 400 },
  { id: "s4", caption: "Signing ceremony for the Community Water Access Act", album: "Legislature", height: 350 },
  { id: "s5", caption: "Meeting with River Gee County farmers cooperative", album: "Community", height: 450 },
  { id: "s6", caption: "Women's Empowerment Workshop launch", album: "Community", height: 400 },
  { id: "s7", caption: "Capitol Hill press conference on infrastructure funding", album: "Press", height: 380 },
  { id: "s8", caption: "Annual constituency development fund distribution", album: "Community", height: 420 },
  { id: "s9", caption: "Joint committee hearing on healthcare infrastructure", album: "Legislature", height: 400 },
];

const VIDEOS = [
  { id: "v1", title: "Floor Speech: Education Enhancement Act", date: "April 15, 2026", duration: "8:32", album: "Legislature" },
  { id: "v2", title: "Town Hall Address – Fish Town, April 2026", date: "April 10, 2026", duration: "45:18", album: "Community" },
  { id: "v3", title: "Press Conference: Health Clinic Groundbreaking", date: "April 8, 2026", duration: "12:04", album: "Press" },
  { id: "v4", title: "Youth Forum Opening Remarks", date: "March 28, 2026", duration: "15:22", album: "Community" },
];

const ALBUMS = ["All", "Legislature", "Community", "Press", "Events", "Other"];

type LightboxItem = { id: string; caption: string; dataUrl?: string | null; isStatic?: boolean; height?: number };

export default function MediaPage() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [albumFilter, setAlbumFilter] = useState("All");
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [uploaded, setUploaded] = useState<StoredMedia[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("rep_gallery_uploads");
    if (stored) {
      try {
        setUploaded(JSON.parse(stored));
      } catch {
        // ignore corrupt data
      }
    }
  }, []);

  const uploadedPhotos = uploaded
    .filter((m) => !m.isVideo)
    .filter((m) => albumFilter === "All" || m.album === albumFilter)
    .sort((a, b) => b.uploadedAt - a.uploadedAt);

  const uploadedVideos = uploaded
    .filter((m) => m.isVideo)
    .filter((m) => albumFilter === "All" || m.album === albumFilter);

  const staticPhotos = STATIC_PHOTOS.filter((p) => albumFilter === "All" || p.album === albumFilter);
  const filteredVideos = VIDEOS.filter((v) => albumFilter === "All" || v.album === albumFilter);

  return (
    <div style={{ backgroundColor: "#F9F5EE" }}>
      <div style={{ background: "linear-gradient(135deg, #001a44, #002868)", borderBottom: "3px solid #C9A84C" }}>
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="text-xs font-semibold mb-2" style={{ color: "#C9A84C" }}>MEDIA GALLERY</div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">Photos & Videos</h1>
          <p className="text-base max-w-2xl" style={{ color: "rgba(249,245,238,0.75)" }}>
            Visual coverage of Representative Poure&apos;s legislative work, community engagements, and official events.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-lg w-fit" style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.1)" }}>
          {(["photos", "videos"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex items-center gap-2 px-5 py-2 rounded-md text-sm font-semibold capitalize transition-all"
              style={
                tab === t
                  ? { backgroundColor: "#002868", color: "#C9A84C" }
                  : { backgroundColor: "transparent", color: "#5A5240" }
              }
            >
              {t === "photos" ? <ImageIcon size={16} /> : <Video size={16} />}
              {t}
            </button>
          ))}
        </div>

        {/* Album filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {ALBUMS.map((a) => (
            <button
              key={a}
              onClick={() => setAlbumFilter(a)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={
                albumFilter === a
                  ? { backgroundColor: "#C9A84C", color: "#002868" }
                  : { backgroundColor: "white", color: "#5A5240", border: "1px solid rgba(0,40,104,0.2)" }
              }
            >
              {a}
            </button>
          ))}
        </div>

        {tab === "photos" ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {/* Uploaded photos (real images) */}
            {uploadedPhotos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setLightbox({ id: photo.id, caption: photo.caption, dataUrl: photo.dataUrl })}
                className="w-full break-inside-avoid rounded-xl overflow-hidden block relative group cursor-zoom-in"
                style={{ boxShadow: "0 2px 12px rgba(0,40,104,0.1)" }}
              >
                {photo.dataUrl ? (
                  <img
                    src={photo.dataUrl}
                    alt={photo.altText}
                    className="w-full object-cover"
                    style={{ maxHeight: "320px" }}
                  />
                ) : (
                  <div className="w-full h-48 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #002868, #001a44)" }}>
                    <ImageIcon size={32} style={{ color: "rgba(201,168,76,0.4)" }} />
                  </div>
                )}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  style={{ backgroundColor: "rgba(0,26,68,0.5)" }}
                >
                  <ZoomIn size={28} style={{ color: "#C9A84C" }} />
                </div>
                <div className="p-3" style={{ backgroundColor: "white" }}>
                  <p className="text-xs" style={{ color: "#5A5240" }}>{photo.caption}</p>
                  <span className="text-xs font-semibold mt-1 inline-block px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868" }}>
                    {photo.album}
                  </span>
                </div>
              </button>
            ))}

            {/* Static placeholder photos */}
            {staticPhotos.map((photo, i) => (
              <button
                key={photo.id}
                onClick={() => setLightbox({ id: photo.id, caption: photo.caption, isStatic: true, height: photo.height })}
                className="w-full break-inside-avoid rounded-xl overflow-hidden block relative group cursor-zoom-in"
                style={{ boxShadow: "0 2px 12px rgba(0,40,104,0.1)" }}
              >
                <div
                  className="w-full flex items-center justify-center"
                  style={{
                    height: `${photo.height * 0.5}px`,
                    background: `linear-gradient(${i % 2 === 0 ? "135deg" : "225deg"}, #002868, #001a44)`,
                  }}
                >
                  <ImageIcon size={32} style={{ color: "rgba(201,168,76,0.4)" }} />
                </div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  style={{ backgroundColor: "rgba(0,26,68,0.6)" }}
                >
                  <ZoomIn size={28} style={{ color: "#C9A84C" }} />
                </div>
                <div className="p-3" style={{ backgroundColor: "white" }}>
                  <p className="text-xs" style={{ color: "#5A5240" }}>{photo.caption}</p>
                  <span className="text-xs font-semibold mt-1 inline-block px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(0,40,104,0.08)", color: "#002868" }}>
                    {photo.album}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {[...uploadedVideos, ...filteredVideos].map((video) => (
              <div
                key={video.id}
                className="rounded-xl overflow-hidden card-hover"
                style={{ backgroundColor: "white", boxShadow: "0 2px 12px rgba(0,40,104,0.08)", border: "2px solid transparent" }}
              >
                <div
                  className="h-48 flex items-center justify-center relative cursor-pointer group"
                  style={{ background: "linear-gradient(135deg, #001a44, #002868)" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: "#C9A84C" }}
                  >
                    <Video size={24} style={{ color: "#002868" }} />
                  </div>
                  {"duration" in video && (
                    <div
                      className="absolute bottom-2 right-3 text-xs font-semibold px-2 py-0.5 rounded"
                      style={{ backgroundColor: "rgba(0,0,0,0.6)", color: "white" }}
                    >
                      {video.duration}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded mb-2 inline-block" style={{ backgroundColor: "#002868", color: "#C9A84C" }}>
                    {video.album}
                  </span>
                  <h3 className="font-semibold text-base mb-1" style={{ color: "#1A1209" }}>
                    {"title" in video ? video.title : video.caption}
                  </h3>
                  {"date" in video && <p className="text-xs" style={{ color: "#5A5240" }}>{video.date}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.9)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="flex flex-col items-center">
            {lightbox.dataUrl ? (
              <img
                src={lightbox.dataUrl}
                alt={lightbox.caption}
                className="rounded-xl object-contain mb-3"
                style={{ maxWidth: "90vw", maxHeight: "75vh" }}
              />
            ) : (
              <div
                className="rounded-xl flex items-center justify-center mb-3"
                style={{ width: "600px", maxWidth: "90vw", height: "360px", background: "linear-gradient(135deg, #002868, #001a44)" }}
              >
                <ImageIcon size={64} style={{ color: "rgba(201,168,76,0.4)" }} />
              </div>
            )}
            <p className="text-center text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
