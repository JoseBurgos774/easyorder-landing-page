"use client";

import React, {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { createRoot } from "react-dom/client";

interface ResponsiveViewportProps {
  children: ReactNode;
  initialWidth?: number; // px
  minWidth?: number; // px
  maxWidth?: number; // px
  className?: string;
}

// Utility: clone styles from parent document into the iframe head
function useSyncStyles(iframeRef: React.RefObject<HTMLIFrameElement | null>) {
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const sync = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;
      // Clear then copy link and style tags
      const head = doc.head;
      head.innerHTML = "";
      const nodes = Array.from(
        document.head.querySelectorAll("link[rel='stylesheet'], style")
      );
      nodes.forEach((n) => {
        head.appendChild(n.cloneNode(true));
      });
    };

    // Initial sync (after iframe loads)
    const onLoad = () => sync();
    iframe.addEventListener("load", onLoad);

    // Try immediate sync for dev (when iframe already loaded)
    sync();

    // Also observe for new style tags (HMR)
    const mo = new MutationObserver(() => sync());
    mo.observe(document.head, { childList: true, subtree: true });

    return () => {
      iframe.removeEventListener("load", onLoad);
      mo.disconnect();
    };
  }, [iframeRef]);
}

export default function ResponsiveViewport({
  children,
  initialWidth = 1024,
  minWidth = 360,
  maxWidth = 1200, // limitado a escritorio
  className,
}: ResponsiveViewportProps) {
  const [width, setWidth] = useState(() =>
    Math.min(Math.max(initialWidth, minWidth), maxWidth)
  );
  const dragging = useRef(false);
  const startX = useRef(0);
  const startW = useRef(width);
  const trackRef = useRef<HTMLDivElement>(null);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  useSyncStyles(iframeRef);

  // Mount children into iframe using React root
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentDocument;
    if (!doc) return;

    // Create mount root inside iframe body
    const mount = doc.createElement("div");
    mount.style.minHeight = "700px"; // ensure decent height
    mount.style.background = "transparent";
    doc.body.innerHTML = "";
    doc.body.appendChild(mount);

    const root = createRoot(mount);
    root.render(<>{children}</>);

    mountRef.current = mount;
    return () => {
      try {
        root.unmount();
      } catch {}
    };
  }, [children]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      dragging.current = true;
      startX.current = e.clientX;
      startW.current = width;
      (e.target as Element).setPointerCapture?.(e.pointerId);
    },
    [width]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - startX.current;
      const next = Math.min(Math.max(startW.current + dx, minWidth), maxWidth);
      setWidth(next);
    },
    [minWidth, maxWidth]
  );

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
  }, []);

  const setPreset = (w: number) =>
    setWidth(Math.min(Math.max(w, minWidth), maxWidth));

  // Determine which preset is active (phone / tablet / desktop)
  const activePreset = useMemo(() => {
    if (width < 600) return "phone";
    if (width < 1000) return "tablet";
    return "desktop";
  }, [width]);

  return (
    <div className={cn("w-full p-4 bg-neutral-50", className)}>
      {/* Controles simples: Teléfono / Tableta / Escritorio */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <button
          onClick={() => setPreset(400)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors",
            activePreset === "phone"
              ? "bg-primary-orange text-white shadow"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          )}
        >
          Teléfono
        </button>
        <button
          onClick={() => setPreset(768)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors",
            activePreset === "tablet"
              ? "bg-primary-orange text-white shadow"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          )}
        >
          Tableta
        </button>
        <button
          onClick={() => setPreset(1200)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors",
            activePreset === "desktop"
              ? "bg-primary-orange text-white shadow"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          )}
        >
          Escritorio
        </button>
      </div>

      {/* Track */}
      <div ref={trackRef} className="relative w-full">
        <div
          className="relative mx-auto rounded-xl border border-neutral-200 bg-white shadow-soft overflow-hidden"
          style={{ width }}
        >
          <iframe
            ref={iframeRef}
            title="responsive-viewport"
            style={{
              width: "100%",
              height: 800,
              border: "none",
              background: "transparent",
            }}
          />
          {/* Drag handle */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            className="absolute right-0 top-0 h-full w-2 cursor-ew-resize bg-transparent"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-1.5 rounded bg-neutral-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
