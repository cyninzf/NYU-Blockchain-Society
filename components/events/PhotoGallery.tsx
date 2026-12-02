"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { EventPhoto } from "@/content/home-events";
import Icon from "../Icon";

/**
 * A past event's photo grid (round 35) with an in-page lightbox (round 36). The tiles keep their
 * round-35 markup — anchors to the full photo — so without JavaScript each still opens the photo;
 * with it, clicking opens the overlay on the same page: the photo sized to the viewport, previous
 * and next (wrapping; arrow keys and swipe too), a counter, and close by button, Esc or the
 * backdrop. Focus is trapped while it's open and returns to the opened tile; body scroll is
 * locked. One quiet fade, none under reduced motion.
 */
export default function PhotoGallery({ photos, labelId }: { photos: EventPhoto[]; labelId: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const show = (i: number) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    openerRef.current = e.currentTarget;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
    openerRef.current = null;
  }, []);
  const step = useCallback(
    (d: number) => setOpen((cur) => (cur === null ? cur : (cur + d + photos.length) % photos.length)),
    [photos.length],
  );

  // While open: Esc and arrow keys, Tab kept inside, body scroll locked, focus moved in.
  useEffect(() => {
    if (open === null) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>(".ev-lb-x")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); return; }
      if (e.key === "Tab" && dialog) {
        const focusable = dialog.querySelectorAll<HTMLButtonElement>("button");
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, step]);

  const p = open === null ? null : photos[open];
  return (
    <>
      <ul className="ev-photos">
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <a href={photo.src} target="_blank" rel="noopener" onClick={show(i)}>
              <Image src={photo.src} alt={photo.alt} fill sizes={i === 0 ? "(max-width: 860px) 100vw, 1120px" : "(max-width: 600px) 50vw, 360px"} />
              <span className="sr"> (opens the full photo)</span>
            </a>
          </li>
        ))}
      </ul>
      {p && open !== null && (
        <div
          className="ev-lb"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="ev-lb-img">
            <Image key={p.src} src={p.src} alt={p.alt} fill sizes="100vw" priority />
          </div>
          <button type="button" className="ev-lb-nav prev" onClick={() => step(-1)} aria-label="Previous photo">
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" className="ev-lb-nav next" onClick={() => step(1)} aria-label="Next photo">
            <Icon name="arrow-right" size={18} />
          </button>
          <button type="button" className="ev-lb-x" onClick={close} aria-label="Close">
            <Icon name="close" size={18} />
          </button>
          <p className="ev-lb-n mono" aria-live="polite">{open + 1} / {photos.length}</p>
        </div>
      )}
    </>
  );
}
