"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Lock, Menu, X } from "lucide-react";
import { SITE_INFO, assetPath } from "@/lib/content";

const NAV_LINKS = [
  { href: "/ce-que-nous-faisons", label: "Ce que nous faisons" },
  { href: "/a-propos", label: "À propos" },
  { href: "/publications", label: "Publications" },
  { href: "/impliquez-vous", label: "Impliquez-vous" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-pac-border bg-pac-white/95 backdrop-blur">
      {/* Subtle institutional top bar */}
      <div className="bg-pac-navy text-white">
        <div className="pac-container flex h-9 items-center justify-between gap-3 text-xs font-medium">
          <p className="min-w-0 truncate">
            <span className="text-pac-yellow font-semibold">
              « {SITE_INFO.motto} »
            </span>
            <span className="hidden sm:inline text-white/80">
              {" "}
              — {SITE_INFO.fullName}
            </span>
          </p>
          <div className="flex items-center gap-4 shrink-0 whitespace-nowrap">
            <Link
              href="/a-propos#transparence"
              className="hidden md:inline text-white/85 transition-colors hover:text-pac-yellow"
            >
              Transparence
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-pac-yellow"
            >
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Connexion équipe</span>
              <span className="sm:hidden">Équipe</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="pac-container flex h-16 sm:h-20 items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label="Accueil ONG PAC — Programme Alimentaire Chrétien"
          onClick={() => setMobileOpen(false)}
        >
          <div className="shrink-0 p-0.5 sm:p-1">
            <Image
              src={assetPath("/images/logo-pac.png")}
              alt="Logo officiel ONG PAC — Programme Alimentaire Chrétien"
              width={56}
              height={56}
              className="h-11 w-11 object-contain sm:h-14 sm:w-14"
              priority
            />
          </div>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="font-heading text-base font-extrabold tracking-tight text-pac-navy sm:text-xl whitespace-nowrap">
              ONG PAC
            </span>
            <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-pac-sky sm:text-xs">
              Programme Alimentaire Chrétien
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-none px-2.5 py-2 font-heading text-[13px] font-semibold transition-colors xl:px-3.5 xl:text-sm ${
                  active
                    ? "bg-pac-navy-soft text-pac-navy"
                    : "text-pac-dark hover:bg-pac-light hover:text-pac-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/impliquez-vous"
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-2 rounded-none bg-pac-yellow px-4 py-2.5 font-heading text-xs font-bold text-pac-navy shadow-sm transition-colors hover:bg-pac-yellow-hover xl:px-5 xl:text-sm"
          >
            <Heart className="h-4 w-4 shrink-0 fill-pac-navy" aria-hidden="true" />
            <span>Nous soutenir</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-pac-border text-pac-navy transition-colors hover:bg-pac-light lg:hidden"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-pac-border bg-pac-white lg:hidden">
          <nav
            aria-label="Navigation mobile"
            className="pac-container flex flex-col gap-1 py-4"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-none px-4 py-3 font-heading text-sm font-semibold transition-colors ${
                    active
                      ? "bg-pac-navy-soft text-pac-navy"
                      : "text-pac-dark hover:bg-pac-light hover:text-pac-navy"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-pac-border pt-4">
              <Link
                href="/impliquez-vous"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-none bg-pac-yellow px-5 py-3 font-heading text-sm font-bold text-pac-navy transition-colors hover:bg-pac-yellow-hover"
              >
                <Heart className="h-4 w-4 fill-pac-navy" aria-hidden="true" />
                <span>Nous soutenir</span>
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-none border border-pac-border px-4 py-2.5 text-sm font-semibold text-pac-navy transition-colors hover:bg-pac-light"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Connexion équipe</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
