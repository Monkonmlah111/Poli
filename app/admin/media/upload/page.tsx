"use client";
import { useState, useRef } from "react";
import AdminGuard from "@/components/AdminGuard";
import AdminLayout from "@/components/AdminLayout";
import { Upload, X, ImageIcon, CheckCircle, Tag } from "lucide-react";

interface FilePreview {
  id: string;
  name: string;
  size: string;
  caption: string;
  altText: string;
  album: string;
  previewUrl: string;
  file: File;
  isVideo: boolean;
}

const ALBUMS = ["Legislature", "Community", "Press", "Events", "Other"];

function toBase64(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

export default function MediaUploadPage() {
  const [files, setFiles] = useState<FilePreview[]>([]);
  const [dragging, setDragging] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (fileList: FileList) => {
    const newFiles: FilePreview[] = Array.from(fileList).map((f) => ({
      id: Math.random().toString(36).slice(2),
      name: f.name,
      size: `${(f.size / 1024).toFixed(0)} KB`,
      caption: "",
      altText: "",
      album: ALBUMS[0],
      previewUrl: URL.createObjectURL(f),
      file: f,
      isVideo: f.type.startsWith("video/"),
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const updateFile = (id: string, field: keyof FilePreview, value: string) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, [field]: value } : f)));
  };

  const removeFile = (id: string) => {
    const target = files.find((f) => f.id === id);
    if (target) URL.revokeObjectURL(target.previewUrl);
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handlePublish = async () => {
    setPublishing(true);
    const published = await Promise.all(
      files.map(async (f) => ({
        id: f.id,
        caption: f.caption || f.name,
        altText: f.altText || f.name,
        album: f.album,
        dataUrl: f.isVideo ? null : await toBase64(f.file),
        isVideo: f.isVideo,
        uploadedAt: Date.now(),
      }))
    );

    const existing = JSON.parse(localStorage.getItem("rep_gallery_uploads") || "[]");
    localStorage.setItem("rep_gallery_uploads", JSON.stringify([...existing, ...published]));

    files.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    setFiles([]);
    setPublishing(false);
    setUploaded(true);
    setTimeout(() => setUploaded(false), 3000);
  };

  const handleClearAll = () => {
    files.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    setFiles([]);
  };

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-4xl">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold" style={{ color: "#002868" }}>Upload Media</h1>
            <p className="text-sm mt-0.5" style={{ color: "#5A5240" }}>Upload photos and videos to the media gallery.</p>
          </div>

          {uploaded && (
            <div
              className="flex items-center gap-3 p-4 rounded-xl mb-5"
              style={{ backgroundColor: "#dcfce7", border: "1px solid #86efac" }}
            >
              <CheckCircle size={20} style={{ color: "#166534" }} />
              <span className="text-sm font-semibold" style={{ color: "#166534" }}>
                Files published to the media gallery successfully!
              </span>
            </div>
          )}

          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); }}
            onClick={() => inputRef.current?.click()}
            className="rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-colors mb-6"
            style={{
              borderColor: dragging ? "#002868" : "rgba(0,40,104,0.25)",
              backgroundColor: dragging ? "rgba(0,40,104,0.04)" : "white",
            }}
          >
            <input
              ref={inputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => e.target.files && addFiles(e.target.files)}
            />
            <Upload size={36} className="mx-auto mb-3" style={{ color: "#C9A84C" }} />
            <div className="font-semibold text-base mb-1" style={{ color: "#002868" }}>
              {dragging ? "Drop files here" : "Drag & drop files here"}
            </div>
            <div className="text-sm" style={{ color: "#5A5240" }}>
              or click to browse · PNG, JPG, MP4, MOV · Max 50MB each
            </div>
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm" style={{ color: "#002868" }}>
                  {files.length} file(s) queued
                </h3>
              </div>

              {files.map((file) => (
                <div
                  key={file.id}
                  className="rounded-xl p-5"
                  style={{ backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,40,104,0.07)", border: "1px solid rgba(0,40,104,0.08)" }}
                >
                  <div className="flex items-start gap-4">
                    {file.isVideo ? (
                      <div
                        className="w-20 h-16 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "rgba(0,40,104,0.08)" }}
                      >
                        <ImageIcon size={20} style={{ color: "#002868" }} />
                      </div>
                    ) : (
                      <img
                        src={file.previewUrl}
                        alt={file.altText || file.name}
                        className="w-20 h-16 rounded-lg object-cover flex-shrink-0"
                        style={{ border: "1px solid rgba(0,40,104,0.12)" }}
                      />
                    )}

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-sm" style={{ color: "#1A1209" }}>{file.name}</div>
                          <div className="text-xs" style={{ color: "#5A5240" }}>{file.size}</div>
                        </div>
                        <button onClick={() => removeFile(file.id)} style={{ color: "#BF0A30" }}>
                          <X size={16} />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1" style={{ color: "#5A5240" }}>Caption</label>
                          <input
                            type="text"
                            value={file.caption}
                            onChange={(e) => updateFile(file.id, "caption", e.target.value)}
                            placeholder="Add a caption…"
                            className="w-full px-3 py-1.5 rounded text-xs outline-none focus:ring-1 focus:ring-blue-400"
                            style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1" style={{ color: "#5A5240" }}>Alt Text</label>
                          <input
                            type="text"
                            value={file.altText}
                            onChange={(e) => updateFile(file.id, "altText", e.target.value)}
                            placeholder="Describe the image…"
                            className="w-full px-3 py-1.5 rounded text-xs outline-none focus:ring-1 focus:ring-blue-400"
                            style={{ border: "1px solid rgba(0,40,104,0.2)", color: "#1A1209" }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Tag size={13} style={{ color: "#C9A84C" }} />
                        <div className="flex gap-1.5 flex-wrap">
                          {ALBUMS.map((a) => (
                            <button
                              key={a}
                              onClick={() => updateFile(file.id, "album", a)}
                              className="px-2 py-0.5 rounded text-xs font-semibold transition-colors"
                              style={
                                file.album === a
                                  ? { backgroundColor: "#002868", color: "#C9A84C" }
                                  : { backgroundColor: "rgba(0,40,104,0.08)", color: "#5A5240" }
                              }
                            >
                              {a}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={handleClearAll}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-70"
                  style={{ backgroundColor: "rgba(191,10,48,0.08)", color: "#BF0A30" }}
                >
                  Clear All
                </button>
                <button
                  onClick={handlePublish}
                  disabled={publishing}
                  className="px-6 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ backgroundColor: "#002868", color: "#C9A84C" }}
                >
                  <Upload size={15} /> {publishing ? "Publishing…" : "Publish to Gallery"}
                </button>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
