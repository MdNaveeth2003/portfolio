"use client";

import { site } from "@/data/site";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell flex min-h-[75svh] flex-col items-start justify-center pt-28">
      <h1 className="display text-4xl">This page didn&rsquo;t load</h1>
      <p className="mt-4 text-lg text-mist">Try again. If it keeps happening, email {site.email}.</p>
      <button type="button" onClick={reset} className="btn btn-solid mt-8">Try again</button>
    </div>
  );
}
