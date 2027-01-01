import type { Metadata } from "next";
import { Listing } from "@/components/Listing";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Apps" };

export default function Apps() {
  const items = projects.filter((p) => p.slug === "flow");
  return <Listing title="Apps" line="Tools people open to get a job done." items={items} />;
}
