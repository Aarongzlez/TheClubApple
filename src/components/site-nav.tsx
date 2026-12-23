"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { OpenStatus } from "@/components/open-status";
import { club, external, moreItems, navItems } from "@/lib/club";
import { useSectionAt } from "@/lib/use-section-at";

export function SiteNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const { tone } = useSectionAt(6);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setCompact(y > 240 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const close = () => dialog.current?.close();

  return (
    <header className="site-header" data-tone={tone}>
      <div className="nav glass" data-compact={compact}>
        <Link href="/" className="nav-logo" aria-label="Club Apple, home">
          <Logo />
        </Link>
        <div className="nav-middle">
          <nav aria-label="Main" className="nav-links" inert={compact}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-status">
            <OpenStatus />
          </div>
        </div>
        <Link className="button button-primary nav-cta" href="/free-trial">
          Try it free
        </Link>
        <button type="button" className="nav-menu" aria-label="Open menu" onClick={() => dialog.current?.showModal()}>
          <Menu aria-hidden="true" size={24} />
        </button>
      </div>

      <dialog ref={dialog} className="menu" aria-label="Menu">
        <div className="menu-top">
          <Link href="/" onClick={close} aria-label="Club Apple, home">
            <Logo />
          </Link>
          <button type="button" className="nav-menu" aria-label="Close menu" onClick={close}>
            <X aria-hidden="true" size={24} />
          </button>
        </div>
        <OpenStatus onNavigate={close} />
        <nav aria-label="Mobile">
          <ul className="menu-main">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="menu-more">
            {moreItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={external.login}>Member login</a>
            </li>
          </ul>
        </nav>
        <div className="menu-actions">
          <Link className="button button-primary" href="/free-trial" onClick={close}>
            Try it free
          </Link>
          <a className="button button-secondary" href={club.phoneHref}>
            Call us
          </a>
        </div>
      </dialog>
    </header>
  );
}
