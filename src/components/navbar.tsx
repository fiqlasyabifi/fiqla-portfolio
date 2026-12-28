"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell paper-edge">

        {/* BRAND: FULL NAME */}
        <Link
          href="/"
          className="brand-mark"
          aria-label={`${siteConfig.name} home`}
          onClick={() => setOpen(false)}
        >
          <span className="brand-dot" />
          <span className="brand-name">
            FIQLA SYABIFI
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <MotionConfig reducedMotion="user">
        <nav
          className="desktop-nav"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${
                  active ? "is-active" : ""
                }`}
              >
                {active && <motion.span layoutId="nav-pill" className="nav-pill" />}
                {item.label}
              </Link>
            );
          })}
        </nav>
        </MotionConfig>

        {/* CONTACT BUTTON */}
        <a
          className="nav-contact"
          href={`mailto:${siteConfig.email}`}
        >
          Let&apos;s talk
          <ArrowUpRight size={14} strokeWidth={2.2} />
        </a>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <nav
          className="mobile-nav paper-edge"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href ? "is-active" : ""
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <a
            href={`mailto:${siteConfig.email}`}
            onClick={() => setOpen(false)}
          >
            Email me ↗
          </a>
        </nav>
      )}
    </header>
  );
}