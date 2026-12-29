"use client";

import { useEffect, useState } from "react";

/** The case-study contents list. Marks the part you are reading. */
export function Contents({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);
  return (
    <ul className="sticky top-28 border-l border-line">
      {items.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            aria-current={active === s.id ? "true" : undefined}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-mist transition-[color,border-color,padding] duration-300 hover:text-paper aria-[current]:border-marigold aria-[current]:pl-5 aria-[current]:text-paper"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
