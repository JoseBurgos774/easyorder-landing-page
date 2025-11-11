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
import { createRoot, Root } from "react-dom/client";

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
  maxWidth = 1280, // límite escritorio ampliado
  className,
}: ResponsiveViewportProps) {
  const [width, setWidth] = useState(() =>
    Math.min(Math.max(initialWidth, minWidth), maxWidth)
  );
  const dragging = useRef(false);
  const startX = useRef(0);
  const startW = useRef(width);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafScheduled = useRef(false);
  const pendingWidth = useRef(width);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<Root | null>(null);

  useSyncStyles(iframeRef);

  // Setup iframe root once and keep it; avoid full remounts (prevents flicker on UI state changes)
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const setup = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;
      // Create or reuse mount
      let mount = doc.getElementById("rv-mount") as HTMLDivElement | null;
      if (!mount) {
        mount = doc.createElement("div");
        mount.id = "rv-mount";
        mount.style.minHeight = "700px";
        mount.style.background = "transparent";
        doc.body.innerHTML = "";
        doc.body.appendChild(mount);
      }
      mountRef.current = mount;
      if (!rootRef.current) {
        rootRef.current = createRoot(mount);
      }
      // Initial render if children already available
      try {
        rootRef.current.render(<>{children}</>);
      } catch {}
    };

    // If iframe already loaded
    setup();
    // Also setup on load to be safe
    iframe.addEventListener("load", setup);
    return () => {
      iframe.removeEventListener("load", setup);
      try {
        rootRef.current?.unmount();
      } catch {}
      rootRef.current = null;
      mountRef.current = null;
    };
  }, []);

  // Render updates when children change without remounting the whole tree
  useEffect(() => {
    if (rootRef.current) {
      try {
        rootRef.current.render(<>{children}</>);
      } catch {}
    }
  }, [children]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      dragging.current = true;
      startX.current = e.clientX;
      startW.current = width;
      (e.target as Element).setPointerCapture?.(e.pointerId);
      // Perf: disable iframe interactions while dragging and prevent text selection
      if (iframeRef.current) iframeRef.current.style.pointerEvents = "none";
      try {
        document.body.style.userSelect = "none";
        document.body.style.cursor = "ew-resize";
      } catch {}
      // Attach global listeners to keep tracking even if pointer leaves handle (helps on tablets)
      // Use non-passive to allow preventDefault in move handler (avoids scroll/jank on tablets)
      window.addEventListener("pointermove", handleWindowPointerMove, {
        passive: false,
      });
      window.addEventListener("pointerup", handleWindowPointerUp);
    },
    [width]
  );

  // Global handlers for smoother dragging on touch/tablet
  const handleWindowPointerMove = (e: PointerEvent) => {
    // Prevent page scroll/pan while resizing on touch devices
    try {
      e.preventDefault();
    } catch {}
    if (!dragging.current) return;
    const dx = e.clientX - startX.current;
    const next = Math.min(Math.max(startW.current + dx, minWidth), maxWidth);
    pendingWidth.current = next;
    if (!rafScheduled.current) {
      rafScheduled.current = true;
      requestAnimationFrame(() => {
        rafScheduled.current = false;
        setWidth(pendingWidth.current);
      });
    }
  };

  const handleWindowPointerUp = (e: PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    if (iframeRef.current) iframeRef.current.style.pointerEvents = "auto";
    try {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    } catch {}
    window.removeEventListener("pointermove", handleWindowPointerMove);
    window.removeEventListener("pointerup", handleWindowPointerUp);
  };

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - startX.current;
      const next = Math.min(Math.max(startW.current + dx, minWidth), maxWidth);
      pendingWidth.current = next;
      if (!rafScheduled.current) {
        rafScheduled.current = true;
        requestAnimationFrame(() => {
          rafScheduled.current = false;
          setWidth(pendingWidth.current);
        });
      }
    },
    [minWidth, maxWidth]
  );

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
    if (iframeRef.current) iframeRef.current.style.pointerEvents = "auto";
    try {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    } catch {}
    window.removeEventListener("pointermove", handleWindowPointerMove);
    window.removeEventListener("pointerup", handleWindowPointerUp);
  }, []);

  const setPreset = (w: number) =>
    setWidth(Math.min(Math.max(w, minWidth), maxWidth));

  // Determine which preset is active (phone / tablet / desktop)
  const activePreset = useMemo(() => {
    if (width < 600) return "phone";
    if (width < 1150) return "tablet";
    return "desktop";
  }, [width]);

  return (
    <div className={cn("w-full p-2 bg-neutral-50", className)}>
      {/* Controles simples: Teléfono / Tableta / Escritorio */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <button
          onClick={() => setPreset(400)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer",
            activePreset === "phone"
              ? "bg-primary-orange text-white shadow"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          )}
        >
          Teléfono
        </button>
        <button
          onClick={() => setPreset(1024)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer",
            activePreset === "tablet"
              ? "bg-primary-orange text-white shadow"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          )}
        >
          Tableta
        </button>
        <button
          onClick={() => setPreset(1280)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer",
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
          style={{ width, willChange: "width" }}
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
            className="absolute right-0 top-0 h-full w-5 cursor-ew-resize bg-transparent touch-none select-none z-10"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-1.5 rounded bg-neutral-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
