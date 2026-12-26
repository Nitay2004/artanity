"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Collections", href: "#collections" },
  { label: "Our craft", href: "#craft" },
  { label: "Custom orders", href: "#custom" },
  { label: "Wholesale", href: "#wholesale" },
];

export function NavLinks() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: [0, 0.1, 0.25] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
      {navItems.map((item) => {
        const isActive = active === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={`group relative py-1 text-sm transition-colors duration-150 ${
              isActive ? "text-brown" : "text-brown/75 hover:text-brown"
            }`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brown transition-transform duration-300 ease-out motion-reduce:transition-none ${
                isActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
