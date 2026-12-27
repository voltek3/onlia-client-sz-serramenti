"use client";

import { motion } from "motion/react";
import { spring } from "./MotionProvider";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SEDI } from "@/data/site-data";

interface SiteHeaderProps {
  variant?: "overlay" | "solid";
  currentPath?: string;
}

const MAIN_NAV = [
  { href: "/#linee", label: "Prodotti" },
  { href: "/posaclima", label: "Metodo & PosaClima" },
  { href: "/realizzazioni", label: "Realizzazioni" },
  { href: "/azienda", label: "Chi Siamo" },
  { href: "/showroom", label: "Showroom" },
  { href: "/contatti", label: "Contatti" },
];

export function SiteHeader({
  variant = "overlay",
  currentPath = "/",
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`site-header ${variant === "solid" ? "site-header--solid" : ""}`}
      >
        <div className="container header-inner">
          <Link
            className="brand-link"
            href="/"
            aria-label="SZ Serramenti — Torna alla home"
          >
            <img
              src="/media/logos/logo-sz-dark.svg"
              alt="SZ Serramenti"
              width={134}
              height={76}
            />
          </Link>

          <nav className="site-nav" aria-label="Navigazione principale">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={currentPath === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="btn-sz btn-sz--sm header-cta-desktop" href="/contatti">
            <span>Contattaci</span>
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            aria-label={
              drawerOpen
                ? "Chiudi menu di navigazione"
                : "Apri menu di navigazione"
            }
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="square"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${drawerOpen ? "is-open" : ""}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      <motion.aside
        initial={false}
        animate={{ x: drawerOpen ? "0%" : "100%", opacity: drawerOpen ? 1 : 0 }}
        transition={spring}
        className={`mobile-drawer ${drawerOpen ? "is-open" : ""}`}
        id="mobileDrawer"
        aria-label="Menu di navigazione mobile"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <div className="drawer-head">
          <img
            src="/media/logos/logo-sz-dark.svg"
            alt="SZ Serramenti"
            width={100}
            height={56}
          />
          <button
            type="button"
            className="drawer-close"
            aria-label="Chiudi menu"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Menu mobile">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="drawer-foot">
          {SEDI[0].tabLabel} ·{" "}
          <a href={SEDI[0].phoneHref} tabIndex={drawerOpen ? 0 : -1}>
            {SEDI[0].phoneDisplay}
          </a>
          <br />
          {SEDI[1].tabLabel} ·{" "}
          <a href={SEDI[1].phoneHref} tabIndex={drawerOpen ? 0 : -1}>
            {SEDI[1].phoneDisplay}
          </a>
        </div>
      </motion.aside>
    </>
  );
}
