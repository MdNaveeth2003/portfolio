import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-[75svh] flex-col items-start justify-center pt-28">
      <h1 className="display text-[clamp(2.2rem,1.4rem+3.4vw,4rem)]">This page doesn&rsquo;t exist</h1>
      <p className="mt-4 max-w-lg text-lg text-mist">The address may have changed. The projects are all listed in one place.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/projects" className="btn btn-solid">See all projects</Link>
        <Link href="/" className="btn btn-line">Go to the home page</Link>
      </div>
    </div>
  );
}
