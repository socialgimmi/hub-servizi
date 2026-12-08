"use client";

import { useEffect, useId, useRef, useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { Arcs, ARC_TONES_DARK } from "@/components/brand/Arcs";
import { buttonClasses } from "@/components/ui/Button";
import { motion as tokens } from "@/design/tokens";
import type { Ui } from "@/content/types";

export interface NavArea {
  slug: string;
  number: string;
  name: string;
  subtitle: string;
}

export function Header({ ui, areas, locale }: { ui: Ui; areas: NavArea[]; locale: "it" | "en" }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const areasRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const mobileId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setAreasOpen(false);
  }, [pathname]);

  // Escape closes everything; lock scroll while the mobile menu is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        menuBtn.current?.focus();
      }
      setAreasOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Click outside closes the areas panel
  useEffect(() => {
    if (!areasOpen) return;
    const onDown = (e: PointerEvent) => {
      if (areasRef.current && !areasRef.current.contains(e.target as Node)) setAreasOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [areasOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const otherLocale = locale === "it" ? "en" : "it";
  const links = [
    { href: "/come-lavoriamo", label: ui.nav.process },
    { href: "/chi-siamo", label: ui.nav.about },
    { href: "/contatti", label: ui.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-hub ${
        scrolled || areasOpen ? "bg-cream/90 shadow-[0_1px_0_rgb(79_69_54/0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-hub flex h-18 items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label={ui.nav.home} className="-m-2 rounded-sm p-2">
          <Logo width={92} priority alt="" />
        </Link>

        <nav aria-label={ui.nav.mainLabel} className="hidden items-center gap-1 lg:flex">
          <div ref={areasRef} className="relative">
            <button
              type="button"
              aria-expanded={areasOpen}
              aria-controls={panelId}
              onClick={() => setAreasOpen((v) => !v)}
              className={`flex min-h-11 items-center gap-1.5 rounded-sm px-4 text-[0.95rem] font-medium transition-colors hover:text-accent-700 ${
                areas.some((a) => isActive(`/${a.slug}`)) ? "text-accent-700" : ""
              }`}
            >
              {ui.nav.areas}
              <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${areasOpen ? "rotate-180" : ""}`} strokeWidth={1.75} />
            </button>
            <AnimatePresence>
              {areasOpen && (
                <m.div
                  id={panelId}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: tokens.duration.fast, ease: tokens.ease }}
                  className="absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 overflow-hidden rounded-md bg-white p-3 shadow-lift"
                >
                  <p className="eyebrow px-4 pb-2 pt-3 text-sand-700">{ui.nav.areasMenu}</p>
                  <ul className="grid grid-cols-2 gap-1">
                    {areas.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/${a.slug}`}
                          className="group flex items-start gap-4 rounded-sm p-4 transition-colors hover:bg-cream"
                          aria-current={isActive(`/${a.slug}`) ? "page" : undefined}
                        >
                          <span className="font-display text-2xl font-light text-sand-600">{a.number}</span>
                          <span>
                            <span className="flex items-center gap-1 font-display text-lg font-medium text-earth-700 group-hover:text-accent-700">
                              {a.name}
                              <ArrowUpRight aria-hidden="true" className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                            <span className="block text-sm text-earth-500">{a.subtitle}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </m.div>
              )}
            </AnimatePresence>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="flex min-h-11 items-center rounded-sm px-4 text-[0.95rem] font-medium transition-colors hover:text-accent-700 aria-[current=page]:text-accent-700"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={pathname}
            locale={otherLocale}
            hrefLang={otherLocale}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-xs font-bold tracking-[0.2em] text-earth-500 transition-colors hover:text-accent-700"
          >
            {otherLocale.toUpperCase()}
            <span className="sr-only" lang={otherLocale}>
              {" "}
              – {otherLocale === "en" ? "English" : "Italiano"}
            </span>
          </Link>
          <span className="hidden md:block">
            <Link href="/contatti" className={buttonClasses("primary", "!min-h-11 whitespace-nowrap !px-5 text-sm")} data-magnetic="">
              {ui.nav.cta}
            </Link>
          </span>
          <button
            ref={menuBtn}
            type="button"
            className="flex size-11 items-center justify-center rounded-sm lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={mobileId}
            aria-label={menuOpen ? ui.nav.closeMenu : ui.nav.openMenu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Menu aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id={mobileId}
            role="dialog"
            aria-modal="true"
            aria-label={ui.nav.mainLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: tokens.duration.base, ease: tokens.ease }}
            className="surface-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-earth-800 text-cream lg:hidden"
          >
            <Arcs tones={ARC_TONES_DARK} className="pointer-events-none absolute bottom-0 right-0 h-[70vh] w-auto" />
            <div className="container-hub relative flex h-18 shrink-0 items-center justify-between">
              <Link href="/" aria-label={ui.nav.home} className="-m-2 p-2">
                <Logo tone="cream" width={92} alt="" />
              </Link>
              <button
                type="button"
                autoFocus
                className="flex size-11 items-center justify-center rounded-sm"
                aria-label={ui.nav.closeMenu}
                onClick={() => {
                  setMenuOpen(false);
                  menuBtn.current?.focus();
                }}
              >
                <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label={ui.nav.mainLabel} className="container-hub relative flex flex-1 flex-col justify-between gap-10 pb-10 pt-6">
              <div>
                <p className="eyebrow mb-4 text-sand-300">{ui.nav.areasMenu}</p>
                <ul className="divide-y divide-cream/10 border-y border-cream/10">
                  {areas.map((a, i) => (
                    <m.li
                      key={a.slug}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * tokens.stagger, duration: tokens.duration.base, ease: tokens.ease }}
                    >
                      <Link href={`/${a.slug}`} className="flex items-baseline gap-4 py-4">
                        <span className="font-display text-sm text-sand-300">{a.number}</span>
                        <span className="font-display text-3xl font-light">{a.name}</span>
                      </Link>
                    </m.li>
                  ))}
                </ul>
                <ul className="mt-8 space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex min-h-11 items-center text-lg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contatti" className={buttonClasses("primary", "w-full")}>
                {ui.nav.cta}
              </Link>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
