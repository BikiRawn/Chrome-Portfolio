"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/data/social";

/**
 * No backend: composes a mailto: link from the fields. Swap `onSubmit` for a
 * POST to an API route or form service later without touching the markup.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "someone"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  const field =
    "w-full rounded-md border border-border-subtle bg-surface-2 px-3 py-2 text-sm text-fg outline-none placeholder:text-fg-faint focus:border-border-strong";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm text-fg-muted">Name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            autoComplete="name"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm text-fg-muted">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            autoComplete="email"
          />
        </label>
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm text-fg-muted">Message</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={field}
          placeholder="What are you building, and how can I help?"
        />
      </label>
      <Button type="submit">Open in email client</Button>
      <p className="text-xs text-fg-faint">
        This opens your email app with the message pre-filled. Prefer direct?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
          {CONTACT_EMAIL}
        </a>
      </p>
    </form>
  );
}
