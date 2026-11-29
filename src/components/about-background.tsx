"use client";

import { useEffect, useRef } from "react";

const columns = 12;
const rows = 8;
const radius = 115;

export function AboutBackground() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const section = field?.closest("section");
    if (!field || !section) return;

    const tiles = Array.from(field.children) as HTMLElement[];
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let pointer = { x: 0, y: 0 };
    let illuminated = new Set<number>();

    const clear = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      for (const index of illuminated)
        tiles[index].style.removeProperty("--tile-light");
      illuminated.clear();
    };

    const paint = () => {
      frame = 0;
      if (!media.matches) return;
      const bounds = field.getBoundingClientRect();
      const gap = parseFloat(window.getComputedStyle(field).columnGap);
      const width = (bounds.width - gap * (columns - 1)) / columns;
      const height = (bounds.height - gap * (rows - 1)) / rows;
      const next = new Set<number>();

      for (let index = 0; index < tiles.length; index++) {
        const x = bounds.left + (index % columns) * (width + gap) + width / 2;
        const y =
          bounds.top +
          Math.floor(index / columns) * (height + gap) +
          height / 2;
        const distance = Math.hypot(pointer.x - x, pointer.y - y);
        if (distance < radius) {
          const light = Math.pow(1 - distance / radius, 1.3);
          tiles[index].style.setProperty("--tile-light", light.toFixed(3));
          next.add(index);
        }
      }
      for (const index of illuminated) {
        if (!next.has(index)) tiles[index].style.removeProperty("--tile-light");
      }
      illuminated = next;
    };

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", clear);
    media.addEventListener("change", clear);
    window.addEventListener("scroll", clear, { passive: true });
    window.addEventListener("resize", clear);
    return () => {
      clear();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", clear);
      media.removeEventListener("change", clear);
      window.removeEventListener("scroll", clear);
      window.removeEventListener("resize", clear);
    };
  }, []);

  return (
    <div
      ref={fieldRef}
      className="about-block-field"
      aria-hidden="true"
      style={{ gridTemplateColumns: `repeat(${columns}, 48px)` }}
    >
      {Array.from({ length: columns * rows }, (_, index) => (
        <span className="about-block" key={index} />
      ))}
    </div>
  );
}
