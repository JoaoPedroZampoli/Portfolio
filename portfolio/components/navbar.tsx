"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { CSSProperties } from "react";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { LocaleSwitch } from "@/components/locale-switch";
import { ThemeSwitch } from "@/components/theme-switch";
import { siteConfig } from "@/config/site";
import { localePath } from "@/lib/navigation";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const home = localePath(locale);
  const items = siteConfig.navItems
    .filter((item) => item.key !== "home")
    .map((item) => ({
      href: localePath(locale, item.href),
      label: dict.nav[item.key],
    }));

  // Só tem efeito no celular; em telas maiores o CSS mostra os itens em linha.
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  // Fecha com Esc, tocando fora ou quando o foco sai do menu.
  useEffect(() => {
    if (!open) return;

    const closeOutside = (event: Event) => {
      const target = event.target as Node;

      if (
        !itemsRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="navbar">
      <nav aria-label={dict.nav.label} className="container">
        <Link
          aria-current={pathname === home ? "page" : undefined}
          className="brand"
          href={home}
        >
          {siteConfig.shortName}
        </Link>
        {/* Antes dos itens no HTML para o Tab ir do botão direto ao menu. */}
        <button
          ref={toggleRef}
          aria-controls="navbar-items"
          aria-expanded={open}
          aria-label={dict.nav.menu}
          className="control menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="24"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="24"
          >
            {/* Com o menu aberto, o CSS gira as linhas até formarem um X. */}
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </button>
        <div
          ref={itemsRef}
          className={clsx("items", open && "open")}
          id="navbar-items"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className="item"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="controls">
          <LocaleSwitch label={dict.nav.changeLanguage} locale={locale} />
          <ThemeSwitch label={dict.nav.toggleTheme} />
        </div>
        <Marker pathname={pathname} />
      </nav>
    </header>
  );
}

/**
 * Traço embaixo do item atual. A navbar não desmonta entre páginas, então basta
 * medir o item novo e deixar a transição do CSS levar o traço até lá.
 */
function Marker({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [style, setStyle] = useState<CSSProperties>({});
  const [slides, setSlides] = useState(false);

  const place = () => {
    const active = ref.current?.parentElement?.querySelector<HTMLElement>(
      ".item[aria-current]",
    );

    // Sem item atual (na home) o traço some, mas guarda a última posição.
    setStyle((previous) =>
      active
        ? {
            opacity: 1,
            transform: `translateX(${active.offsetLeft}px) scaleX(${active.offsetWidth / 100})`,
          }
        : { ...previous, opacity: 0 },
    );
  };

  useLayoutEffect(() => {
    // Só desliza se já estava visível na página anterior.
    setSlides(ref.current?.style.opacity === "1");
    place();
  }, [pathname]);

  // A largura dos itens muda com a janela e quando a fonte termina de carregar.
  useEffect(() => {
    const fix = () => {
      setSlides(false);
      place();
    };

    window.addEventListener("resize", fix);
    void document.fonts.ready.then(fix);

    return () => window.removeEventListener("resize", fix);
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={clsx("marker", slides && "slides")}
      style={style}
    />
  );
}

export default Navbar;
