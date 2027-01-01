import type { Metadata } from "next";
import Image from "next/image";
import { Contact } from "@/components/Contact";
import { PageLink } from "@/components/Motion";
import { Label, Scrub, Split } from "@/components/Text";
import { Zoom } from "@/components/Zoom";
import { project, projects } from "@/data/projects";
import { colours } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = project((await params).slug);
  return { title: p.name, description: p.summary };
}

export default async function ProjectPage({ params }: Props) {
  const p = project((await params).slug);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <>
      <section className="full" style={colours(p.ground, p.text)}>
        <div className="inner reveal">
          <Split as="h1" lines={[p.name, p.tag]} reveal />
          <p className="serif">{p.summary}</p>
          <div className="shot"><Image src={p.cover.src} alt={p.cover.alt} loading="eager" /></div>
        </div>
      </section>

      <section className="reveal-text grid">
        <Label>The problem</Label>
        <div className="c-main">
          <Scrub>{p.lead}</Scrub>
          <dl>
            {p.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {p.url && (
              <div>
                <dt>Live site</dt>
                <dd>
                  <a href={p.url} target="_blank" rel="noopener">{new URL(p.url).host.replace("www.", "")}</a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <section className="rows grid">
        <Label>The work</Label>
        <div className="c-main">
          {p.work.map((w) => (
            <div key={w.title} className="row">
              <div>
                <h3>{w.title}</h3>
                <p className="serif">{w.text}</p>
              </div>
              <figure><Zoom src={w.src} alt={w.alt} /></figure>
            </div>
          ))}
        </div>
      </section>

      {p.result && (
        <section className="reveal-text grid">
          <Label>Result</Label>
          <div className="c-main">
            <Scrub>{p.result.title}</Scrub>
            <p className="serif after">{p.result.text}</p>
          </div>
        </section>
      )}

      <PageLink className="nextp grid" href={`/work/${next.slug}`} style={colours(next.ground, next.text)}>
        <Label>Next project</Label>
        <span className="c-main"><Split as="span" lines={[next.name, next.tag]} /></span>
      </PageLink>
      <Contact />
    </>
  );
}
