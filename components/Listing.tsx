import type { Project } from "@/data/projects";
import { Contact } from "./Contact";
import { Label, Split } from "./Text";
import { Tiles } from "./Tiles";

export const Listing = ({ title, line, items }: { title: string; line: string; items: Project[] }) => (
  <>
    <section className="top grid">
      <Label>{title}</Label>
      <div className="c-head reveal"><Split as="h1" lines={[title, line]} reveal /></div>
    </section>
    <section className="listing grid">
      <Label>Projects</Label>
      <div className="c-main"><Tiles items={items} /></div>
    </section>
    <Contact />
  </>
);
