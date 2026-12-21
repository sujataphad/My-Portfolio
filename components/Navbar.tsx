"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = ["About", "Skills", "Education", "Projects", "Resume", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-mauve/15 bg-cream/75 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="flex items-center justify-between px-6 py-4 md:px-16 md:py-5">
        {/* 3. Name + subtle sparkle motif */}
        <Link
          href="/#hero"
          className="group flex items-center gap-2 font-serif text-2xl font-medium tracking-wide text-deep-mauve transition-opacity duration-300 hover:opacity-80"
        >
          <span
            aria-hidden
            className="text-xs text-mauve/70 transition-transform duration-500 ease-out group-hover:rotate-45"
          >
            ✦
          </span>
          <span>Sujata Phad</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-mid transition-colors hover:text-deep-mauve md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        {/* 2. Floating pill container on desktop + 4. sibling fade on hover */}
        <ul
          className={`${
            open ? "flex" : "hidden"
          } group/list absolute inset-x-0 top-full flex-col gap-3 border-b border-mauve/15 bg-cream/95 px-6 py-6 backdrop-blur-md md:static md:flex md:flex-row md:items-center md:gap-1 md:rounded-full md:border md:border-mauve/15 md:bg-cream/50 md:px-2 md:py-1.5 md:backdrop-blur-sm`}
        >
          {links.map((link) => {
            const isContact = link === "Contact";
            const isActive = pathname === "/" && active === link.toLowerCase();

            if (isContact) {
              return (
                <li key={link} className="mt-2 md:ml-2 md:mt-0">
                  <Link
                    href="/#contact"
                    onClick={() => setOpen(false)}
                    className={`inline-block rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? "bg-deep-mauve text-cream"
                        : "bg-deep-mauve/90 text-cream hover:bg-deep-mauve"
                    }`}
                  >
                    {link}
                  </Link>
                </li>
              );
            }

            return (
              <li key={link}>
                <a
                  href={`/#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className={`group relative inline-flex flex-col items-center px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 group-hover/list:opacity-50 hover:!opacity-100 ${
                    isActive
                      ? "text-deep-mauve"
                      : "text-text-mid/80 hover:text-deep-mauve"
                  }`}
                >
                  <span>{link}</span>

                  {/* Center-out hairline underline on hover */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3.5 bottom-0.5 h-px origin-center bg-mauve/60 transition-transform duration-300 ease-out ${
                      isActive
                        ? "scale-x-0"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Soft active dot indicator */}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 size-1 rounded-full bg-deep-mauve transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}