// Page effects that run outside React: they only touch classes and inline
// styles on elements React renders once, or fill elements React leaves empty.

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) =>
  r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [
  ...r.querySelectorAll<T>(s),
];
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export const isCalm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
export const isPhone = () => innerWidth <= 800;

/* ---------- Blocks ---------- */

/** A column is [grid columns spanned, gutters included]; a row is a share of the height. */
type Column = [cols: number, gutters: number];
type Cell = [row: number, col: number];

const WIDE: Column[] = [[2, 1], [2, 2], [3, 3], [4, 3], [1, 1]];
const MID: Column[] = [[2, 1], [2, 2], [3, 3], [2, 2], [3, 3]];
const THIN: Column[] = [[1, 0], [3, 3], [1, 1], [1, 1]];
const FOOT: Column[] = [[1, 0], [2, 2], [1, 1], [2, 2], [2, 2], [2, 2], [1, 1], [1, 1]];

function blocks(box: HTMLElement, cols: Column[], rows: number[], at: Cell[]) {
  const grid = document.createElement("div");
  grid.className = "blocks";
  grid.style.gridTemplateColumns = cols
    .map(([c, g]) => `calc(${c} * var(--col) + ${g} * var(--g))`)
    .join(" ");
  grid.style.gridTemplateRows = rows.map((r) => r + "%").join(" ");
  box.replaceChildren(grid);
  return at.map(([r, c]) => {
    const cell = document.createElement("i");
    cell.style.gridArea = `${r + 1}/${c + 1}`;
    grid.append(cell);
    return cell;
  });
}

/**
 * A new pattern for every page change, made of blocks that only touch at corners:
 * one run top to bottom, one left to right, then short branches until about 30% is filled.
 */
function walk(R: number, C: number): Cell[] {
  const filled = Array.from({ length: R }, () => Array<boolean>(C).fill(false));
  const cells: Cell[] = [];
  const random = (n: number) => Math.floor(Math.random() * n);
  const inside = (r: number, c: number) => r >= 0 && r < R && c >= 0 && c < C;
  const touches = (r: number, c: number) =>
    [[0, -1], [0, 1], [-1, 0], [1, 0]].some(([y, x]) => inside(r + y, c + x) && filled[r + y][c + x]);
  const add = (r: number, c: number) => {
    if (filled[r][c]) return;
    filled[r][c] = true;
    cells.push([r, c]);
  };
  const run = (r: number, c: number, dir: string, toEdge: boolean) => {
    add(r, c);
    for (let k = 0; k < 20; k++) {
      if (toEdge && ((dir === "down" && r === R - 1) || (dir === "right" && c === C - 1))) break;
      if (!toEdge && Math.random() < 0.25) break;
      const next = [-1, 1]
        .map((s): Cell => {
          if (dir === "up") return [r - 1, c + s];
          if (dir === "down") return [r + 1, c + s];
          if (dir === "left") return [r + s, c - 1];
          return [r + s, c + 1];
        })
        .filter(([y, x]) => inside(y, x) && (toEdge || !filled[y][x]) && !touches(y, x));
      if (!next.length) break;
      [r, c] = next[random(next.length)];
      add(r, c);
    }
  };
  run(0, random(C), "down", true);
  const left = cells.filter((x) => x[1] === 0);
  run(left.length ? left[random(left.length)][0] : random(R), 0, "right", true);
  for (let k = 0; k < 60 && cells.length < R * C * 0.3; k++) {
    const [r, c] = cells[random(cells.length)];
    run(r, c, ["up", "left", "down", "right"][random(4)], false);
  }
  return cells;
}

/* ---------- Page change ---------- */

/** Cells for the page-change panel, bottom row first. */
export function wipeBlocks(wipe: HTMLElement) {
  const [cols, rows] = isPhone()
    ? [THIN, [15, 25, 15, 10, 15, 20]]
    : [WIDE, [10, 15, 30, 10, 15, 20]];
  return blocks(wipe, cols, rows, walk(rows.length, cols.length).sort((a, b) => b[0] - a[0]));
}

export const slide = (wipe: HTMLElement, from: string, to: string, delay = 0) =>
  wipe.animate([{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }], {
    duration: 300,
    delay,
    easing: "cubic-bezier(.65,0,.35,1)",
    fill: "both",
  });

export const fade = (cells: HTMLElement[], from: number, to: number, delay: number) =>
  cells.forEach((c, i) =>
    c.animate([{ opacity: from }, { opacity: to }], {
      duration: 300,
      delay: delay + i * (300 / cells.length),
      fill: "both",
    }),
  );

/* ---------- Home picture ---------- */

/** The moving wall arrives as big soft squares, then sharpens. */
function mosaic(page: HTMLElement, calm: boolean) {
  const band = $(".band", page);
  if (!band) return;
  band.classList.add("in");
  const canvas = $<HTMLCanvasElement>(".mosaic", band);
  const x = canvas?.getContext("2d");
  if (calm || !canvas || !x) return;

  const box = band.getBoundingClientRect();
  const n = isPhone() ? 10 : 24;
  const k = n / box.width;
  canvas.width = n;
  canvas.height = Math.max(1, Math.round(n * (box.height / box.width)));
  x.fillStyle = "#14151c";
  x.fillRect(0, 0, canvas.width, canvas.height);
  for (const tile of $$(".lane span", band)) {
    const r = tile.getBoundingClientRect();
    if (r.right < 0 || r.left > box.right) continue;
    const X = (r.left - box.left) * k;
    const Y = (r.top - box.top) * k;
    x.fillStyle = tile.style.getPropertyValue("--c");
    x.fillRect(X, Y, r.width * k, r.height * k);
    const img = $<HTMLImageElement>("img", tile);
    if (img?.complete && img.naturalWidth) {
      x.globalAlpha = 0.6;
      x.drawImage(img, X + k * 18, Y + k * 18, (r.width - 36) * k, (r.height - 18) * k);
      x.globalAlpha = 1;
    }
  }
  canvas.style.transition = "none";
  canvas.style.opacity = "1";
  void canvas.offsetHeight;
  canvas.style.transition = "";
  canvas.style.transitionDelay = "1.3s";
  canvas.style.opacity = "0";
}

/* ---------- Scroll ---------- */

/** Starts every effect on the page that is now showing. Returns the clean-up. */
export function startEffects(page: HTMLElement) {
  const calm = isCalm();
  const stop = new AbortController();
  const divider = $(".divider", page);
  const foot = $(".foot-cells")!;
  const scrubs = $$(".scrub", page).map((p) => ({ p, letters: $$(".ch", p) }));
  const cards = $$(".card", page);
  const drift = $(".drift", page);
  const shots = $$(".full .shot", page);
  const labels = $$(".label", page);
  let footCells: HTMLElement[] = [];

  function layout() {
    const phone = isPhone();
    if (divider) {
      const cells = phone
        ? blocks(divider, THIN, [40, 20, 40], [[0, 3], [1, 0], [1, 2], [2, 1]])
        : blocks(divider, MID, [30, 40, 30], [[0, 3], [1, 0], [1, 2], [1, 4], [2, 1]]);
      cells.forEach((c, i) => (c.style.transitionDelay = i * 0.2 + "s"));
    }
    footCells = phone
      ? blocks(foot, THIN, [22, 20, 20, 18, 20], [[0, 3], [1, 1], [2, 0], [2, 2], [3, 3], [4, 1]])
      : blocks(foot, FOOT, [20, 17, 17, 13, 15, 18], [
          [3, 3], [4, 7], [5, 0], [2, 6], [1, 4], [0, 7], [5, 4], [3, 1], [4, 2], [4, 5],
        ]);
  }

  // Footer blocks arrive one after another, tied to the scroll, and leave the same way.
  function footer(V: number) {
    const r = foot.getBoundingClientRect();
    const t = clamp((V - r.top) / r.height) * (1.5 + 0.15 * (footCells.length - 1));
    footCells.forEach((c, i) => {
      const k = calm ? 1 : clamp((t - i * 0.15) / 1.5);
      c.style.opacity = (0.05 * (1 - (1 - k) ** 2)).toFixed(4);
    });
  }

  let frame = 0;
  function draw() {
    frame = 0;
    const V = innerHeight;
    for (const { p, letters } of scrubs) {
      const r = p.getBoundingClientRect();
      const lit = Math.round(clamp((V * 0.88 - r.top) / (r.height + V * 0.36)) * letters.length);
      letters.forEach((c, i) => c.classList.toggle("on", i < lit));
    }
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      const top = card.getBoundingClientRect().top;
      const covered = next ? clamp(1 - next.getBoundingClientRect().top / V) : 0;
      card.style.setProperty("--dim", (covered * 0.6).toFixed(3));
      if (calm) return;
      $(".shot", card)!.style.transform = `translateY(${(clamp(top / V) * 22 - covered * 4).toFixed(2)}%)`;
      $(".inner", card)!.style.transform = `translateY(${(-covered * 6).toFixed(2)}%)`;
    });
    if (!calm) {
      if (drift) drift.style.transform = `translateY(${Math.min(scrollY, V * 1.5) * 0.12}px)`;
      shots.forEach((s) => (s.style.transform = `translateY(${Math.min(scrollY, V) * 0.14}px)`));
    }
    labels.forEach((l) => (l.style.opacity = l.getBoundingClientRect().top < 52 ? "0" : "1"));
    footer(V);
  }
  const ask = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }),
    { threshold: 0.2 },
  );
  $$(".reveal", page).forEach((el) => reveal.observe(el));

  const showDivider = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("shown")),
    { rootMargin: "0px 0px -25% 0px" },
  );
  if (divider) showDivider.observe(divider);

  layout();
  let phone = isPhone();
  addEventListener("scroll", ask, { passive: true, signal: stop.signal });
  addEventListener(
    "resize",
    () => {
      if (isPhone() !== phone) {
        phone = isPhone();
        layout();
      }
      ask();
    },
    { signal: stop.signal },
  );
  draw();
  mosaic(page, calm);

  return () => {
    stop.abort();
    cancelAnimationFrame(frame);
    reveal.disconnect();
    showDivider.disconnect();
  };
}
