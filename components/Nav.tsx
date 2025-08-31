"use client";
import Link from "next/link";
import Image from "next/image";
import { NAV, SITE } from "@/lib/site";
import { Button } from "./ui/Button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border header-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" aria-label="ホーム">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="Minimalist Studio" width={28} height={28} priority />
            <span className="font-semibold tracking-wide">{SITE.COMPANY_NAME}</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-subtle hover:text-foreground" aria-label={n.label}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" aria-label="お問い合わせへ">
            <Button className="ml-2">{SITE.PRIMARY_CTA_TEXT}</Button>
          </Link>
        </nav>

        <button
          className="md:hidden btn btn-ghost"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="メニュー"
        >
          ☰
        </button>
      </div>

      <div id="mobile-menu" className={cn("md:hidden border-t border-border", open ? "block" : "hidden")}>
        <div className="container-page py-4 flex flex-col gap-3">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-subtle hover:text-foreground" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            <Button className="w-full mt-2">{SITE.PRIMARY_CTA_TEXT}</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
