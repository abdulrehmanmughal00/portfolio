"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [mounted, setMounted] = useState(false);
  const [menuTop, setMenuTop] = useState(96);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const updateActiveLink = () => {
      const threshold = window.innerHeight * 0.35;
      let current = "";
      links.forEach((link) => {
        const section = document.querySelector<HTMLElement>(link.href);
        if (section && section.getBoundingClientRect().top <= threshold) {
          current = link.href;
        }
      });
      setActiveLink(current);
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(
      () => menuRef.current?.querySelector("a")?.focus(),
      80,
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = [
        toggleRef.current,
        ...Array.from(menuRef.current?.querySelectorAll("a") ?? []),
      ].filter(Boolean) as HTMLElement[];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey ? index - 1 : index + 1;
      event.preventDefault();
      items[(next + items.length) % items.length]?.focus();
    };

    const desktop = window.matchMedia("(min-width: 821px)");
    const onBreakpoint = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      window.clearTimeout(focusTimer);
      root.style.overflow = "";
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const toggleMenu = () => {
    const rect = toggleRef.current?.getBoundingClientRect();
    if (rect) setMenuTop(Math.max(rect.bottom + 18, 16));
    setOpen((value) => !value);
  };

  // Unlock before the browser follows the anchor
  const closeForNavigation = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    setOpen(false);
  };

  return (
    <header className={open ? "header menu-open" : "header"}>
      <div className="nav-inner">
        <a
          className="brand"
          href="#top"
          aria-label="Abdul Rehman home"
          onClick={closeForNavigation}
        >
          <span className="brand-mark">
            A<span>✦</span>
          </span>
          <span className="brand-name">
            ABDUL REHMAN<small>FULL STACK DEVELOPER</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeLink === link.href ? "active" : undefined}
              aria-current={activeLink === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact" onClick={closeForNavigation}>
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="burger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>

      {mounted &&
        createPortal(
          <div
            className={open ? "m-menu is-open" : "m-menu"}
            style={{ "--menu-top": `${menuTop}px` } as CSSProperties}
          >
            <div className="m-backdrop" onClick={() => setOpen(false)} />
            <nav
              ref={menuRef}
              id="mobile-navigation"
              className="m-panel"
              aria-label="Mobile navigation"
            >
              {links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{ "--i": i } as CSSProperties}
                  aria-current={
                    activeLink === link.href ? "location" : undefined
                  }
                  onClick={closeForNavigation}
                >
                  <span className="m-row">
                    <small>0{i + 1}</small>
                    {link.label}
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              ))}
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}
