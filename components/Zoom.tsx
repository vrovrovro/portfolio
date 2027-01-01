"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { isPhone } from "@/lib/motion";

/** A screenshot that opens full size. */
export function Zoom({ src, alt }: { src: StaticImageData; alt: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main")!;
    const from = button.current;
    const stop = new AbortController();
    main.inert = true;
    document.body.style.overflow = "hidden";
    addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false), { signal: stop.signal });
    addEventListener("popstate", () => setOpen(false), { capture: true, signal: stop.signal });
    return () => {
      stop.abort();
      main.inert = false;
      document.body.style.overflow = "";
      from?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button ref={button} type="button" className="zoom" aria-label={`Enlarge: ${alt}`} onClick={() => setOpen(true)}>
        <Image src={src} alt={alt} />
        <span>Enlarge</span>
      </button>
      {open &&
        createPortal(
          <div className="viewer" role="dialog" aria-modal="true" aria-label="Full size screen">
            <button type="button" autoFocus onClick={() => setOpen(false)}>Close</button>
            <div tabIndex={0}>
              <Image
                src={src}
                alt={alt}
                loading="eager"
                style={isPhone() ? { width: Math.min(Math.max(src.width * 0.75, innerWidth - 24), 900) } : undefined}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
