"use client";

import { useState } from "react";
import { formatClipTime } from "@/lib/types";

// Shows "Watch scene" for steps that have `clipStart` (seconds) set in data/case.js.
// Set NEXT_PUBLIC_VIDEO_URL to a YouTube link, a Google Drive share link, or an
// .mp4 URL (e.g. one placed in public/video/).
const VIDEO_URL = process.env.NEXT_PUBLIC_VIDEO_URL || "";

function youTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function driveId(url: string): string | null {
  const m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  return m ? m[1] : null;
}

function player(url: string, start: number) {
  const yt = youTubeId(url);
  if (yt) {
    return { kind: "iframe" as const, src: `https://www.youtube-nocookie.com/embed/${yt}?start=${start}&autoplay=1&rel=0`, open: `https://www.youtube.com/watch?v=${yt}&t=${start}s` };
  }
  const drive = driveId(url);
  if (drive) {
    // Drive's player can't jump to a time; the student skips to the timestamp shown.
    return { kind: "iframe" as const, src: `https://drive.google.com/file/d/${drive}/preview`, open: `https://drive.google.com/file/d/${drive}/view` };
  }
  return { kind: "video" as const, src: `${url}#t=${start}`, open: `${url}#t=${start}` };
}

export default function VideoButton({ start, className = "", label }: { start: number; className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const time = formatClipTime(start);

  if (!VIDEO_URL) {
    return (
      <span className={className} title="Matching scene in the video shown in class">
        🎬 Video {time}
      </span>
    );
  }

  const p = player(VIDEO_URL, Math.max(0, Math.floor(start)));
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} title={`Watch this scene (from ${time})`}>
        ▶ {label || `Watch scene (${time})`}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }}
          onClick={() => setOpen(false)}>
          <div className="w-full max-w-4xl rounded-lg overflow-hidden" style={{ background: "#000" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-white" style={{ background: "#1f2922" }}>
              <span>Scene from {time}</span>
              <span className="flex gap-3">
                <a href={p.open} target="_blank" rel="noopener noreferrer" className="underline">Open in new tab</a>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close video">✕ Close</button>
              </span>
            </div>
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              {p.kind === "iframe" ? (
                <iframe src={p.src} className="absolute inset-0 w-full h-full" allow="autoplay; encrypted-media; fullscreen" allowFullScreen title="Case video" />
              ) : (
                <video src={p.src} className="absolute inset-0 w-full h-full" controls autoPlay playsInline />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
