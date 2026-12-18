"use client";

import { useState } from "react";

// Shows "Read in case PDF" for steps that have `casePdf` set in data/case.js
// (a copy of the case handout with that step's passage highlighted, in public/case/).
export default function PdfButton({ url, page, className = "" }: { url?: string; page?: number; className?: string }) {
  const [open, setOpen] = useState(false);
  if (!url) return null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}
        title="Open the case scenario PDF with this part highlighted">
        📄 Read in case PDF
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => setOpen(false)}>
          <div className="w-full max-w-4xl h-[90vh] flex flex-col rounded-lg overflow-hidden" style={{ background: "#fff" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-white shrink-0" style={{ background: "#1f2922" }}>
              <span>A Difficult Child — case scenario (this part is highlighted in yellow)</span>
              <span className="flex gap-3">
                <a href={page ? `${url}#page=${page}` : url} target="_blank" rel="noopener noreferrer" className="underline">Open in new tab</a>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close PDF">✕ Close</button>
              </span>
            </div>
            <iframe src={`${url}#${page ? `page=${page}&` : ""}view=FitH`} className="flex-1 w-full" title="Case scenario PDF" />
          </div>
        </div>
      )}
    </>
  );
}
