import type { Metadata } from "next";
import { Listing } from "@/components/Listing";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Websites" };

export default function Websites() {
  const items = projects.filter((p) => p.group === "websites");
  return <Listing title="Websites" line="Pages that say one thing clearly." items={items} />;
}
