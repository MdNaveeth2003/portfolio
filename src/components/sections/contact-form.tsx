"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { CircleCheck, Send } from "lucide-react";
import { site } from "@/data/site";
import { limits, validateContact, type ContactErrors, type ContactFields } from "@/lib/contact";

const empty: ContactFields = { name: "", email: "", company: "", message: "" };
const subscribe = () => () => {};

export function ContactForm() {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const started = useRef(0);
  // The button works only once the page is ready to send
  const ready = useSyncExternalStore(subscribe, () => true, () => false);

  const set = (key: keyof ContactFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    started.current ||= Date.now();
    const next = { ...fields, [key]: e.target.value };
    setFields(next);
    if (errors[key]) setErrors({ ...errors, [key]: validateContact(next)[key] });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(fields);
    setErrors(found);
    const first = (["name", "email", "company", "message"] as const).find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: trap.current?.value ?? "", elapsed: Date.now() - started.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error);
      setStatus("sent");
      setFields(empty);
    } catch (err) {
      setProblem((err instanceof Error && err.message) || "");
      setStatus("failed");
    }
  };

  if (status === "sent")
    return (
      <div className="glass rounded-xl p-8" role="status">
        <CircleCheck size={32} className="text-leaf" aria-hidden />
        <p className="mt-4 text-xl font-semibold">Message sent</p>
        <p className="mt-1 text-mist">I&rsquo;ll reply to the email address you entered.</p>
      </div>
    );

  const field = (key: keyof ContactFields, label: string, autoComplete?: string) => {
    const props = {
      id: `contact-${key}`,
      name: key,
      value: fields[key],
      onChange: set(key),
      maxLength: limits[key],
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
      className: "field mt-1.5",
    };
    return (
      <div>
        <label htmlFor={props.id} className="font-medium">
          {label}
        </label>
        {key === "message" ? (
          <textarea {...props} rows={6} />
        ) : (
          <input {...props} type={key === "email" ? "email" : "text"} autoComplete={autoComplete} />
        )}
        {errors[key] && (
          <p id={`contact-${key}-error`} className="mt-1.5 text-coral">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="glass space-y-5 rounded-xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your name", "name")}
        {field("email", "Your email", "email")}
      </div>
      {field("company", "Company (optional)", "organization")}
      {field("message", "Message")}
      {/* Hidden from people. Only automated spam fills it in. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input ref={trap} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn btn-solid" disabled={!ready || status === "sending"}>
        <Send size={18} aria-hidden className="nudge-side" />
        {status === "sending" ? "Sending message" : "Send message"}
      </button>
      <p role="alert" className="text-coral empty:hidden">
        {status === "failed" && `${problem || "The message could not be sent."} You can also email ${site.email}.`}
      </p>
    </form>
  );
}
