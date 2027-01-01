import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Label, Scrub, Split } from "@/components/Text";
import { jobs } from "@/data/jobs";

export const metadata: Metadata = { title: "About" };

const numbers = [
  ["$1M", "annual recurring revenue at Testlify, which I helped it reach"],
  ["30+", "products and websites designed and shipped"],
  ["20+", "client sites designed and built in Webflow"],
  ["5.0", "star rating on Fiverr across 17+ reviews"],
];

export default function About() {
  return (
    <>
      <section className="top grid">
        <Label>About</Label>
        <div className="c-head reveal">
          <Split as="h1" lines={["About", "Designer who started in code."]} reveal />
        </div>
      </section>
      <section className="reveal-text grid">
        <Label>How I work</Label>
        <div className="c-main">
          <Scrub>
            I work in Figma and Webflow, and in code with React, Next.js, JavaScript, HTML and CSS. I start with what
            people need to do next, then design the screens around that.
          </Scrub>
        </div>
      </section>
      <section className="nums grid">
        <Label>So far</Label>
        <div className="c-main">
          {numbers.map(([number, text]) => (
            <div key={number}>
              <b>{number}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="rows grid">
        <Label>Experience</Label>
        <div className="c-main">
          {jobs.map((job) => (
            <div key={job.where} className="row job">
              <div>
                <h3>{job.where}</h3>
                <p className="when">{job.when}</p>
              </div>
              <p className="serif">{job.what}</p>
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </>
  );
}
