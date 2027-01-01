import { Label, Split } from "@/components/Text";

export default function NotFound() {
  return (
    <section className="top grid">
      <Label>Not found</Label>
      <div className="c-head reveal">
        <Split as="h1" lines={["Nothing here", "The menu has everything there is."]} reveal />
      </div>
    </section>
  );
}
