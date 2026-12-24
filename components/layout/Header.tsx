"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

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

  return (
    <header className="header">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="Abdul Rehman home">
          <span className="brand-mark">A<span>✦</span></span>
          <span className="brand-name">ABDUL REHMAN<small>FULL STACK DEVELOPER</small></span>
        </a>
        <nav id="main-navigation" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeLink === link.href ? "active" : undefined}
              aria-current={activeLink === link.href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
