import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import { colours } from "@/lib/site";
import { PageLink } from "./Motion";

type Block = [x: number, y: number, width: number, height: number];

// Hover blocks: three layouts, then mirrored and flipped, so no two projects share one.
const W = 408;
const H = 542;
const A: Block[] = [[163, 0, 81, 208], [244, 208, 163, 118], [0, 422, 81, 120], [81, 208, 82, 214]];
const B: Block[] = [[163, 281, 245, 96], [0, 80, 163, 201], [80, 377, 83, 165], [163, 0, 83, 80]];
const D: Block[] = [[163, 183, 163, 96], [326, 0, 82, 183], [163, 415, 83, 127], [0, 279, 163, 136]];
const mirror = (p: Block[]) => p.map(([x, y, w, h]): Block => [W - x - w, y, w, h]);
const flip = (p: Block[]) => p.map(([x, y, w, h]): Block => [x, H - y - h, w, h]);
const patterns = [A, B, D, mirror(A), mirror(B), mirror(D), flip(A), flip(B)];

export const Tiles = ({ items }: { items: Project[] }) => (
  <div className="tiles">
    {items.map((p) => (
      <PageLink key={p.slug} className="tile" href={`/work/${p.slug}`} style={colours(p.ground)}>
        <span className="frame">
          <Image src={p.cover.src} alt="" />
          <svg className="hv" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {patterns[projects.indexOf(p) % patterns.length].map(([x, y, width, height]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} />
            ))}
          </svg>
        </span>
        <b>{p.name}</b>
        <small>{p.kind}</small>
      </PageLink>
    ))}
  </div>
);
