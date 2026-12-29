import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Ambient } from "@/components/motion/ambient";
import { MotionProvider } from "@/components/motion/motion-provider";
import { site } from "@/data/site";
import { getResume } from "@/lib/resume";
import { pageMetadata, siteUrl } from "@/lib/seo";
import "./globals.css";

const archivo = localFont({
  src: "../assets/fonts/archivo-variable.woff2",
  variable: "--font-archivo",
  weight: "400 700",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
});

const figtree = localFont({
  src: "../assets/fonts/figtree-variable.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: `${site.name} | ${site.headline}`,
    description: site.description,
    path: "/",
  }),
  title: { default: `${site.name} | ${site.headline}`, template: `%s | ${site.name}` },
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
};

export const viewport: Viewport = { themeColor: "#0b1826", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${figtree.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.word>span,.art *{transform:none!important;opacity:1!important}.art{clip-path:none!important}`}</style>
        </noscript>
        <div className="curtain" aria-hidden />
        <a
          href="#main"
          className="btn btn-solid fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Ambient />
          <SiteHeader resume={getResume()} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
