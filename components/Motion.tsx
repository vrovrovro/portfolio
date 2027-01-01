"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { fade, isCalm, slide, startEffects, wipeBlocks } from "@/lib/motion";

export type PanelName = "work" | "talk" | "menu";

const Context = createContext<{
  go: (href: string) => void;
  panel: PanelName | null;
  toggle: (name: PanelName) => void;
} | null>(null);

export const useMotion = () => useContext(Context)!;

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Page changes: a panel slides up over the old page and its blocks fill in from the
 * bottom row, the new page takes its place behind it, and the panel leaves upwards.
 */
export function Motion({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [panel, setPanel] = useState<PanelName | null>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const cells = useRef<HTMLElement[] | null>(null); // set while the panel covers the page
  const turn = useRef(0);
  const shown = useRef(path);

  const clear = useCallback(() => {
    wipe.current!.getAnimations().forEach((a) => a.cancel());
    wipe.current!.style.visibility = "";
    cells.current = null;
  }, []);

  const uncover = useCallback(async () => {
    if (!cells.current) return;
    const mine = turn.current;
    fade(cells.current, 0.05, 0, 0);
    await slide(wipe.current!, "0%", "-100%", 200).finished.catch(() => {});
    if (mine !== turn.current) return;
    clear();
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [clear]);

  const cover = useCallback(
    async (swap: () => void) => {
      const mine = ++turn.current;
      clear();
      if (isCalm()) return swap();
      const next = wipeBlocks(wipe.current!);
      wipe.current!.style.visibility = "visible";
      slide(wipe.current!, "100%", "0%");
      fade(next, 0, 0.05, 150);
      await new Promise((r) => setTimeout(r, 760));
      if (mine !== turn.current) return;
      cells.current = next;
      swap();
    },
    [clear],
  );

  const go = useCallback(
    (href: string) => {
      setPanel(null);
      if (href === shown.current) {
        scrollTo({ top: 0, behavior: isCalm() ? "auto" : "smooth" });
        return;
      }
      cover(() => router.push(href, { scroll: false }));
    },
    [cover, router],
  );

  // Runs when a new page has taken the old one's place.
  useBrowserLayoutEffect(() => {
    shown.current = path;
    scrollTo(0, 0);
    const stop = startEffects(document.getElementById("main")!);
    uncover();
    return stop;
  }, [path, uncover]);

  useEffect(() => {
    const stop = new AbortController();
    const { signal } = stop;
    history.scrollRestoration = "manual";

    // Links shared from the first version of the site looked like /#/work/testlify.
    if (location.hash.startsWith("#/")) router.replace(location.hash.slice(1));

    // Back and forward: hold the event until the panel covers the page, then hand it to Next.js.
    let passing = false;
    addEventListener(
      "popstate",
      (e) => {
        if (passing) return;
        setPanel(null);
        if (location.pathname === shown.current && !wipe.current!.style.visibility) return;
        e.stopImmediatePropagation();
        cover(() => {
          passing = true;
          dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
          passing = false;
          if (location.pathname === shown.current) uncover();
        });
      },
      { capture: true, signal },
    );
    addEventListener("keydown", (e) => e.key === "Escape" && setPanel(null), { signal });
    addEventListener(
      "click",
      (e) => {
        if (!(e.target as Element).closest(".panel, [data-panel]")) setPanel(null);
      },
      { signal },
    );
    return () => stop.abort();
  }, [cover, router, uncover]);

  const toggle = useCallback((name: PanelName) => setPanel((p) => (p === name ? null : name)), []);

  return (
    <Context value={{ go, panel, toggle }}>
      {children}
      <div className="wipe" ref={wipe} aria-hidden="true" />
    </Context>
  );
}

/** A link to another page of the site, with the page change. */
export function PageLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { go } = useMotion();
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(href);
      }}
      {...props}
    />
  );
}
