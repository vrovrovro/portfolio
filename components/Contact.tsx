"use client";

import { useState, type FormEvent } from "react";
import { email } from "@/lib/site";
import { Label, Split } from "./Text";

export function Contact() {
  const [note, setNote] = useState("");

  // There is no server behind the form: Send opens the visitor's own email app.
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name)).trim();
    if (!value("message")) {
      setNote("Write a message first.");
      form.querySelector("textarea")!.focus();
      return;
    }
    const subject = "Portfolio enquiry" + (value("name") && ` from ${value("name")}`);
    const body = value("message") + (value("email") && `\n\nReply to: ${value("email")}`);
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote(`Your email app should open. If it doesn’t, write to ${email}.`);
  }

  return (
    <section className="contact grid">
      <Label>Contact</Label>
      <div className="c-head">
        <Split lines={["Get in touch", "Tell me what you’re making."]} />
      </div>
      <form className="form" noValidate onSubmit={send}>
        <label>
          <span>Your name</span>
          <input name="name" placeholder="Name" autoComplete="name" />
        </label>
        <label>
          <span>Your email</span>
          <input name="email" type="email" placeholder="you@company.com" autoComplete="email" />
        </label>
        <label>
          <span>Message</span>
          <textarea name="message" rows={5} placeholder="Enter message..." />
        </label>
        <button type="submit">Send</button>
        <p className="note" role="status">{note}</p>
      </form>
    </section>
  );
}
