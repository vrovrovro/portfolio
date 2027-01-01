import type { Metadata } from "next";
import { Listing } from "@/components/Listing";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Products" };

export default function Products() {
  const items = projects.filter((p) => p.group === "products");
  return <Listing title="Products" line="Software people work in all day." items={items} />;
}
