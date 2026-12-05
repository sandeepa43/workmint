"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cx } from "@/lib/utils";

const links = [
  { href: "/tools", label: "All tools" },
  { href: "/templates", label: "Templates" },
  { href: "/blog", label: "Resources" },
];

export const SiteHeader = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const handleToggle = () => setOpen((value) => !value);
  const handleClose = () => setOpen(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="text-[22px] font-extrabold tracking-tight text-mint" onClick={handleClose}>
          workmint.
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cx("text-sm font-medium", pathname === link.href ? "text-mint" : "text-ink hover:text-mint")}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/profile" className="rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-mint-deep">
            My workspace
          </Link>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-line bg-card px-3 py-1.5 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={handleToggle}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-card px-4 py-3 md:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block rounded-lg px-2 py-2 text-sm font-medium hover:bg-paper" onClick={handleClose}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/profile" className="mt-1 block rounded-lg bg-mint px-4 py-2 text-center text-sm font-semibold text-white" onClick={handleClose}>
                My workspace
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
};
