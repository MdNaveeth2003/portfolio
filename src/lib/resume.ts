import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/data/site";

export type ResumeLink = { ready: boolean; href: string; label: string; download?: string };

/** Checked when the site is built, so adding the PDF needs no code change. */
export function getResume(): ResumeLink {
  const ready = existsSync(join(process.cwd(), "public", site.resumeFile));
  return ready
    ? { ready, href: site.resumeFile, label: "Download resume", download: site.resumeDownloadName }
    : {
        ready,
        href: `mailto:${site.email}?subject=${encodeURIComponent("Resume request")}`,
        label: "Request resume",
      };
}
