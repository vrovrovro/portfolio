import type { CSSProperties } from "react";

export const email = "kunalkoli0010@gmail.com";
export const linkedin = "https://www.linkedin.com/in/kunal-koli-117482146/";
export const fiverr = "https://www.fiverr.com/kunalkoli0010";

export const pages = [
  { href: "/products", name: "Products" },
  { href: "/websites", name: "Websites" },
  { href: "/apps", name: "Apps" },
  { href: "/about", name: "About" },
];

/** Sets the ground (--c) and text (--f) colours the stylesheet reads. */
export const colours = (ground: string, text?: string) =>
  ({ "--c": ground, ...(text && { "--f": text }) }) as CSSProperties;
