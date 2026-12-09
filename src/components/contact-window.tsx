"use client";

import { useState } from "react";
import { Copy, Mail } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import { Window } from "@/components/window";

// new_message.eml: visitors type a subject and message, "Send" opens their
// own mail app with everything filled in. Nothing is sent from the site itself.
export function ContactWindow() {
  const [subject, setSubject] = useState(portfolio.contactSubject);
  const [body, setBody] = useState(`Hi ${portfolio.nickname ?? portfolio.name.split(" ")[0]},\n\n`);
  const [copied, setCopied] = useState(false);

  const mailto = `mailto:${portfolio.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy my email:", portfolio.contactEmail);
    }
  }

  const row = "grid grid-cols-[72px_1fr] border-b-2 text-sm sm:grid-cols-[90px_1fr]";
  const cell = "label-mono flex items-center border-r-2 px-3 text-[11px]";

  return (
    <Window title="new_message.eml" icon={<Mail className="size-3.5" />}>
      <div className={row}>
        <span className={cell}>To</span>
        <span className="truncate px-3 py-2.5">{portfolio.contactEmail}</span>
      </div>
      <label className={row}>
        <span className={cell}>Subject</span>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="min-w-0 bg-transparent px-3 py-2.5 outline-none focus:bg-paper-2"
        />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          className="block w-full resize-y bg-transparent px-3 py-3 text-sm leading-relaxed outline-none focus:bg-paper-2"
        />
      </label>
      <div className="flex flex-wrap items-center gap-3 border-t-2 p-3">
        <a href={mailto} className="btn-press bg-ink text-paper">
          Send →
        </a>
        <button type="button" onClick={copyEmail} className="btn-press bg-paper">
          <Copy className="size-4" />
          {copied ? "Copied!" : "Copy email"}
        </button>
      </div>
    </Window>
  );
}
