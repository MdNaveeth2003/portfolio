"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { Menu, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/resume-button";
import { SocialLinks } from "@/components/ui/social-links";
import { transitions } from "@/config/motion";
import { navigation, site } from "@/data/site";
import type { ResumeLink } from "@/lib/resume";

/** Finds which home-page section is in the middle of the screen. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navigation.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : "";
}

export function SiteHeader({ resume }: { resume: ResumeLink }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const section = useActiveSection(home);
  const active = pathname.startsWith("/projects") ? "projects" : section;
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 34 });
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 80rem)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab" && header.current) {
        // Keep the keyboard inside the open menu
        const items = [...header.current.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => el.offsetParent);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      {/* The transition name sits on the glass itself: on a parent it would switch the blur off */}
      <div
        className={`glass relative mx-auto max-w-[76rem] rounded-xl ${open ? "!bg-deep" : ""}`}
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="flex h-14 items-center justify-between pl-4 pr-1.5">
          <Link href="/" className="font-display font-semibold [font-stretch:112%]" onClick={() => setOpen(false)}>
            {site.name}
          </Link>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className="group relative block px-3 py-2.5 text-[0.95rem] text-mist transition-colors hover:text-paper aria-[current]:text-paper"
                  >
                    {label}
                    <span className="absolute inset-x-3 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-marigold transition-transform duration-500 ease-out-soft group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ResumeButton resume={resume} className="btn-solid !hidden !min-h-11 text-[0.95rem] xl:!inline-flex" />
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center rounded-lg xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        <div aria-hidden className="absolute inset-x-4 bottom-0 h-px overflow-hidden">
          <m.div className="h-full origin-left bg-marigold" style={{ scaleX: progress }} />
        </div>
        <AnimatePresence>
          {open && (
            <m.div
              id="mobile-menu"
              className="overflow-hidden xl:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={transitions.menu}
            >
              <nav aria-label="Mobile" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-4 pb-4 pt-2">
                <ul>
                  {navigation.map(({ id, label }, i) => (
                    <m.li
                      key={id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...transitions.menu, delay: 0.05 + i * 0.035 }}
                    >
                      <Link href={`/#${id}`} onClick={() => setOpen(false)} className="block py-2.5 font-display text-xl font-medium [font-stretch:112%]">
                        {label}
                      </Link>
                    </m.li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between">
                  <ResumeButton resume={resume} className="btn-solid" />
                  <SocialLinks />
                </div>
              </nav>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
