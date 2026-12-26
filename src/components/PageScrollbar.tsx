"use client";

import { useEffect, useRef } from "react";

const MIN_THUMB = 48;

/**
 * Floating scrollbar with no track, so the page shows behind it.
 * Scrolling stays native; this only draws the position and handles dragging.
 * globals.css decides when it replaces the browser's scrollbar.
 */
export function PageScrollbar() {
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const grabOffset = useRef<number | null>(null);

  useEffect(() => {
    const rail = railRef.current!;
    const thumb = thumbRef.current!;
    const root = document.documentElement;

    function update() {
      const view = root.clientHeight;
      const maxScroll = root.scrollHeight - view;
      rail.style.visibility = maxScroll > 0 ? "visible" : "hidden";
      if (maxScroll <= 0) return;
      const size = Math.max(MIN_THUMB, (view * view) / root.scrollHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      thumb.style.height = `${size}px`;
      thumb.style.transform = `translateY(${progress * (view - size)}px)`;
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollToPointer(clientY: number) {
    const root = document.documentElement;
    const travel = root.clientHeight - thumbRef.current!.offsetHeight;
    if (travel <= 0) return;
    const progress = (clientY - grabOffset.current!) / travel;
    window.scrollTo({
      top: progress * (root.scrollHeight - root.clientHeight),
      behavior: "instant",
    });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const box = thumbRef.current!.getBoundingClientRect();
    const onThumb = event.clientY >= box.top && event.clientY <= box.bottom;
    // Pressing beside the thumb centers it on the pointer, then drags as usual.
    grabOffset.current = onThumb ? event.clientY - box.top : box.height / 2;
    if (!onThumb) scrollToPointer(event.clientY);
  }

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="page-scrollbar"
      onPointerDown={handlePointerDown}
      onPointerMove={(event) => {
        if (grabOffset.current !== null) scrollToPointer(event.clientY);
      }}
      onLostPointerCapture={() => {
        grabOffset.current = null;
      }}
    >
      <div ref={thumbRef} className="page-scrollbar-thumb" />
    </div>
  );
}
