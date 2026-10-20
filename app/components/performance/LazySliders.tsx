"use client";

import type { ComponentType } from "react";
import { useEffect, useRef, useState } from "react";

export default function LazySliders() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [components, setComponents] = useState<{
    Mobile: ComponentType;
    Desktop: ComponentType;
  } | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    let cancelled = false;
    let requested = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || requested) return;

        requested = true;
        observer.disconnect();

        void Promise.all([
          import("../slider/sliderMobile"),
          import("../slider/sliderDescktop"),
        ])
          .then(([mobile, desktop]) => {
            if (cancelled) return;

            setComponents({
              Mobile: mobile.default,
              Desktop: desktop.default,
            });
          })
          .catch((error) => {
            console.error("Failed to load sliders:", error);
          });
      },
      {
        rootMargin: "600px 0px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {components ? (
        <>
          <components.Mobile />
          <components.Desktop />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="w-full aspect-[4014/2101] md:aspect-[4015/985]"
        />
      )}
    </div>
  );
}
