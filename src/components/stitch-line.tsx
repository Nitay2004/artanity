"use client";

import { useEffect, useRef, useState } from "react";

type StitchLineProps = {
  light?: boolean;
  className?: string;
};

export function StitchLine({ light = false, className = "" }: StitchLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <svg viewBox="0 0 1200 2" preserveAspectRatio="none" className="block h-px w-full">
        <line
          x1="0"
          y1="1"
          x2="1200"
          y2="1"
          stroke={light ? "rgba(247, 244, 238, 0.22)" : "rgba(166, 83, 53, 0.32)"}
          strokeWidth="1"
          strokeDasharray="6 7"
          vectorEffect="non-scaling-stroke"
          className={`transition-[clip-path] duration-1000 ease-out motion-reduce:transition-none ${
            drawn
              ? "[clip-path:inset(0_0_0_0)]"
              : "[clip-path:inset(0_100%_0_0)] motion-reduce:[clip-path:inset(0_0_0_0)]"
          }`}
        />
      </svg>
    </div>
  );
}
