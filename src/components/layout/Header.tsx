"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/lib/site";

function isActive(pathname: string, href: string) {
  const clean = (p: string) => p.replace(/\/+$/, "") || "/";
  const p = clean(pathname);
  const h = clean(href);
  return h === "/" ? p === "/" : p === h || p.startsWith(`${h}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // close the menu on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("a, button")];
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled || open ? "bg-paper/90 shadow-[0_1px_0_var(--line)] backdrop-blur-md" : "bg-paper/0"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group font-display relative block px-3.5 py-2 text-[0.95rem] transition-colors ${
                        active ? "text-ink" : "text-slate hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-[image:var(--spectrum-x)] transition-transform duration-300 ease-out ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden md:block">
            <Link href="/assistants/" className="btn btn-primary !min-h-[2.6rem] !px-4 !text-[0.88rem]">
              Explore AI Assistants
              <ArrowRight className="arrow-right" size={16} aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="text-ink -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile menu — outside <header> so the header's backdrop-filter doesn't trap this fixed panel */}
      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        className="bg-paper fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto md:hidden"
      >
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <nav aria-label="Mobile" className="container-x relative flex min-h-full flex-col pt-6 pb-10">
          <ul className="border-line border-t">
            {mainNav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-line border-b">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="font-display text-ink flex items-baseline gap-4 py-5 text-3xl tracking-tight"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-slate w-7 text-xs tracking-[0.16em]">0{i + 1}</span>
                    <span className={active ? "text-gradient" : undefined}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/assistants/" className="btn btn-primary mt-auto w-full" onClick={() => setOpen(false)}>
            Explore AI Assistants
            <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </>
  );
}
