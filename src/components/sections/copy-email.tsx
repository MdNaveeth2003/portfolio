"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
      <a href={`mailto:${email}`} className="text-[clamp(1.15rem,0.8rem+1.7vw,2rem)] font-display font-semibold [font-stretch:112%]">
        <span className="link-line">{email}</span>
      </a>
      <button type="button" onClick={copy} className="btn btn-line">
        {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
        <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
      </button>
    </div>
  );
}
