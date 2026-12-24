"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import styles from "./MainNav.module.css";

type NavItem = { label: string; href: string };

export function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Full menu from 1160px. Below that, a Menu button opens a panel that works with
 * the keyboard, closes with Escape (focus returns to the button), and announces
 * whether it is open through aria-expanded.
 */
export function MainNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const panelId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Close the panel after navigating to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const links = (variant: "wideLink" | "panelLink") =>
    items.map((item) => {
      const current = isCurrent(pathname, item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          className={`${styles.link} ${styles[variant]} ${current ? styles.current : ""}`}
          aria-current={current ? "page" : undefined}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <>
      <nav className={styles.navWide} aria-label="Main menu">
        {links("wideLink")}
      </nav>

      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M4 1l12 14M16 1L4 15" /> : <path d="M2 2h16M2 8h16M2 14h16" />}
        </svg>
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <nav ref={panelRef} id={panelId} className={styles.panel} aria-label="Main menu" hidden={!open}>
        {links("panelLink")}
      </nav>
    </>
  );
}
