"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const PreviewFrame = ({ children }: { children: ReactNode }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  const [height, setHeight] = useState(900);

  useEffect(() => {
    const frame = frameRef.current;
    const sheet = sheetRef.current;
    if (!frame || !sheet) return;
    const update = () => {
      const sheetWidth = sheet.offsetWidth || 794;
      const nextScale = Math.min(1, frame.clientWidth / sheetWidth);
      setScale(nextScale > 0 ? nextScale : 1);
      setHeight(sheet.offsetHeight || 900);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="relative w-full print:static">
      <div className="relative overflow-hidden print:!h-auto print:overflow-visible" style={{ height: Math.max(height * scale, 1) }}>
        <div
          ref={sheetRef}
          className="absolute top-0 left-0 w-[210mm] print:static print:!w-auto print:!transform-none"
          style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
