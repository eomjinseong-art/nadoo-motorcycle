"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CarStrip } from "@/components/CarStrip";
import { VisitorCounter } from "@/components/VisitorCounter";
import { NAV, SITE_MARK, SITE_NAME, SITE_NAME_EN } from "@/lib/site";

function active(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur">
      <CarStrip medium="header" />
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2" aria-label={`${SITE_NAME} 홈`}>
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-full border border-copper bg-stone font-serif text-sm text-copper"
          >
            {SITE_MARK}
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-lg leading-tight tracking-wide text-ink">{SITE_NAME}</span>
            <span className="mt-0.5 block text-[10px] leading-none tracking-[0.16em] text-copper">{SITE_NAME_EN}</span>
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <VisitorCounter />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-line text-ink sm:hidden"
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden>{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      <nav aria-label="주요 메뉴" className="mx-auto hidden max-w-6xl gap-1 overflow-x-auto px-3 pb-2 sm:flex">
        {NAV.map((item) => {
          const on = active(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={on ? "page" : undefined}
              className={`shrink-0 rounded-full px-3 py-2 text-sm ${on ? "bg-copper/10 font-semibold text-copper" : "text-muted hover:bg-stone hover:text-ink"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {open ? (
        <nav aria-label="주요 메뉴" className="grid grid-cols-2 gap-2 border-t border-line px-4 py-3 sm:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-2 text-sm hover:bg-copper/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
      <div className="dentil opacity-70" aria-hidden />
    </header>
  );
}
