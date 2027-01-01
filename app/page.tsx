import Image from "next/image";
import { Contact } from "@/components/Contact";
import { PageLink } from "@/components/Motion";
import { Label, Scrub, Split } from "@/components/Text";
import { Tiles } from "@/components/Tiles";
import { project, type Project } from "@/data/projects";
import { flowStats, testlifyTests } from "@/lib/images";
import { colours } from "@/lib/site";

const featured = ["testlify", "phlox", "flow", "fruture", "citizen", "phloxsite"].map(project);
const more = ["weelock", "studious"].map(project);

const cover = (slug: string) => ({ src: project(slug).cover.src, ground: project(slug).ground });
const lanes = [
  ["testlify", "citizen", "flow", "fruture", "weelock"].map(cover),
  [
    ...["phloxsite", "phlox", "studious"].map(cover),
    { src: flowStats, ground: project("flow").ground },
    { src: testlifyTests, ground: project("testlify").ground },
  ],
];

const Card = ({ p }: { p: Project }) => (
  <article className="card" style={colours(p.ground, p.text)}>
    <div className="inner">
      <Split as="h3" lines={[p.name, p.tag]} />
      <p className="serif">{p.lead}</p>
      <PageLink className="shot" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
        <Image src={p.cover.src} alt={p.cover.alt} />
      </PageLink>
      <PageLink className="more" href={`/work/${p.slug}`}>
        Open project<span className="vh"> {p.name}</span>
      </PageLink>
    </div>
  </article>
);

export default function Home() {
  return (
    <>
      <section className="hero grid">
        <div className="c-main reveal">
          <p className="brand">Kunal Koli</p>
          <Split
            as="h1"
            lines={["I design the products people work in all day,", "and build the websites they visit once."]}
            tones={["lo", "hi"]}
            reveal
            inline
          />
        </div>
        <div className="band">
          <div className="drift" aria-hidden="true">
            {lanes.map((lane, i) => (
              <div key={i} className={i ? "lane back" : "lane"}>
                {/* Twice, so the loop has no gap. */}
                {[...lane, ...lane].map((t, j) => (
                  <span key={j} style={colours(t.ground)}>
                    <Image src={t.src} alt="" loading="eager" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <canvas className="mosaic" aria-hidden="true" />
          <p className="intro">
            I’m a UI/UX designer who started in frontend, so I know what my designs cost to build. I’ve shipped 30+
            products and websites.
          </p>
        </div>
      </section>

      <section className="reveal-text grid">
        <Label>The problem</Label>
        <div className="c-main">
          <Scrub>
            Most software asks people to work around it. A hiring manager digs through five tabs to decide on one
            candidate. An office chases photographers in a spreadsheet.
          </Scrub>
          <Scrub>Most websites bury the one thing a visitor came for.</Scrub>
          <Scrub>
            My job is to make the next step obvious, on a screen someone uses all day and on a page they give ten
            seconds.
          </Scrub>
        </div>
      </section>

      <div className="divider" aria-hidden="true" />

      <div className="work">
        <div className="pin"><Label>Selected work</Label></div>
        <section className="intro-work grid">
          <div className="c-main reveal">
            <Split lines={["Products and websites", "Six I’d like you to see."]} reveal />
          </div>
        </section>
        <section className="cards">
          {featured.map((p) => <Card key={p.slug} p={p} />)}
        </section>
      </div>

      <section className="rows grid">
        <Label>Also made</Label>
        <div className="c-main"><Tiles items={more} /></div>
      </section>
      <Contact />
    </>
  );
}
