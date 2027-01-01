"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { projects } from "@/data/projects";
import { email, fiverr, linkedin, pages } from "@/lib/site";
import { Logo } from "./Logo";
import { PageLink, useMotion, type PanelName } from "./Motion";

const links = [{ href: "/", name: "Home" }, ...pages];

function Toggle({ name, children, className }: { name: PanelName; children: ReactNode; className?: string }) {
  const { panel, toggle } = useMotion();
  return (
    <button
      type="button"
      className={className}
      data-panel={name}
      aria-expanded={panel === name}
      aria-controls={`p-${name}`}
      onClick={() => toggle(name)}
    >
      {children}
    </button>
  );
}

function Panel({ name, children }: { name: PanelName; children: ReactNode }) {
  const { panel } = useMotion();
  return (
    <div className={panel === name ? "panel open" : "panel"} id={`p-${name}`}>
      <div>{children}</div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const open = projects.find((p) => path === `/work/${p.slug}`);
  const current = open ? `/${open.group}` : path;

  return (
    <>
      <header>
        <PageLink className="logo" href="/" aria-label="Kunal Koli, home">
          <Logo />
        </PageLink>
        <nav aria-label="Main">
          {links.map((l) => (
            <PageLink key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined}>
              {l.name}
            </PageLink>
          ))}
        </nav>
        <Toggle name="menu" className="menu-btn">
          <i>/</i> Menu
        </Toggle>
        <div className="drops">
          <Toggle name="work">
            Projects <em>{projects.length}</em>
          </Toggle>
          <Toggle name="talk">Contact me</Toggle>
        </div>
      </header>
      <Panel name="work">
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <PageLink href={`/work/${p.slug}`}>
                <span className="thumb" style={{ background: p.logo.ground }}>
                  <Image src={p.logo.src} alt="" />
                </span>
                <span>
                  <b>{p.name}</b>
                  <small>{p.kind}</small>
                </span>
              </PageLink>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel name="talk">
        <a href={`mailto:${email}`}>{email}</a>
        <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={fiverr} target="_blank" rel="noopener">Fiverr</a>
      </Panel>
      <Panel name="menu">
        {links.map((l) => (
          <PageLink key={l.href} href={l.href}>{l.name}</PageLink>
        ))}
        <a href={`mailto:${email}`}>Contact me</a>
      </Panel>
    </>
  );
}
