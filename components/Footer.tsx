"use client";

import { useEffect, useRef } from "react";
import { email, fiverr, linkedin, pages } from "@/lib/site";
import { Logo } from "./Logo";
import { PageLink } from "./Motion";

export function Footer() {
  const word = useRef<HTMLParagraphElement>(null);

  // Sizes the name so it runs exactly from margin to margin.
  useEffect(() => {
    const el = word.current!;
    const box = el.parentElement!;
    const fit = () => {
      const s = getComputedStyle(box);
      const width = box.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      for (let i = 0; i < 3; i++) {
        const size = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = (size * width) / el.getBoundingClientRect().width + "px";
      }
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  return (
    <footer>
      <div className="grid">
        <p className="copy">
          Kunal Koli
          <br />
          Portfolio, 2026
        </p>
        <ul className="soc">
          <li><a href={linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={fiverr} target="_blank" rel="noopener">Fiverr</a></li>
          <li><a href={`mailto:${email}`}>Email</a></li>
        </ul>
        <ul className="map">
          {pages.map((l) => (
            <li key={l.href}><PageLink href={l.href}>{l.name}</PageLink></li>
          ))}
          <li><a href={`mailto:${email}`}>Contact me</a></li>
        </ul>
      </div>
      <div className="mark" aria-hidden="true">
        <p ref={word}><Logo />unal Koli</p>
      </div>
      <div className="foot-cells" aria-hidden="true" />
    </footer>
  );
}
