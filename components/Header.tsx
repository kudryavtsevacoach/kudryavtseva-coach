"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type MenuLink = { href: string; label: string; description?: string };

const navigation: (MenuLink & { children?: MenuLink[] })[] = [
  { href: "/", label: "Главная" },
  {
    href: "/services",
    label: "Услуги",
    children: [
      {
        href: "/services/for-leaders",
        label: "Для собственников и руководителей",
        description:
          "Индивидуальная работа, диагностика и системное делегирование",
      },
      {
        href: "/services/for-teams",
        label: "Для команд и HR",
        description: "Оценка компетенций, корпоративное обучение и практикумы",
      },
      {
        href: "/services/personal-growth",
        label: "Для частных клиентов",
        description:
          "Коучинг и психологическая работа, стратегия и её внедрение",
      },
    ],
  },
  {
    href: "/programs",
    label: "Программы",
    children: [
      {
        href: "/programs#avtorskie",
        label: "Авторские программы",
        description: "«Итоги. Фокус. Стратегия»",
      },
      {
        href: "/programs#partnerskie",
        label: "Партнёрские программы",
        description: "«Руководитель-лидер» в партнёрстве с AGPromotion",
      },
    ],
  },
  { href: "/about", label: "Обо мне" },
  { href: "/vishnevy-sad", label: "Авторский проект «Заговори»" },
  {
    href: "/blog",
    label: "Материалы",
    children: [
      { href: "/blog", label: "Блог" },
      { href: "/events", label: "Мероприятия" },
      { href: "/cases", label: "Кейсы" },
    ],
  },
  { href: "/contacts", label: "Контакты" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setExpanded(null);
    setMobileOpen(false);
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (expanded) {
          event.currentTarget
            .querySelector<HTMLButtonElement>(
              '[aria-expanded="true"].nav-disclosure',
            )
            ?.focus();
          setExpanded(null);
        } else if (mobileOpen) {
          closeMenus();
          mobileToggle.current?.focus();
        }
      }}
    >
      <div className="site-shell">
        <Link className="site-brand" href="/" onClick={closeMenus}>
          <Image
            src="/brand/nk-book.svg"
            alt=""
            width={46}
            height={34}
            unoptimized
          />
          <span>Надежда Кудрявцева</span>
        </Link>
        <button
          ref={mobileToggle}
          className="nav-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="site-menu"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setExpanded(null);
          }}
        >
          Меню
        </button>
        <nav
          id="site-menu"
          className={mobileOpen ? "open" : undefined}
          aria-label="Основное меню"
        >
          {navigation.map(({ href, label, children }, index) => {
            const active =
              pathname === href ||
              children?.some((child) => child.href === pathname);
            if (!children)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenus}
                >
                  {label}
                </Link>
              );

            const open = expanded === href;
            const panelId = `site-submenu-${index}`;
            return (
              <div
                key={href}
                className={`nav-split${active || open ? " nav-active" : ""}`}
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia("(min-width: 1041px)").matches
                  )
                    setExpanded(href);
                }}
                onPointerLeave={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    window.matchMedia("(min-width: 1041px)").matches &&
                    !event.currentTarget.contains(document.activeElement)
                  )
                    setExpanded((value) => (value === href ? null : value));
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setExpanded((value) => (value === href ? null : value));
                }}
              >
                <Link
                  className="nav-parent"
                  href={href}
                  onClick={closeMenus}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
                <button
                  className="nav-disclosure"
                  type="button"
                  aria-label={`${label} — подменю`}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setExpanded(open ? null : href)}
                >
                  <span className="nav-chevron" aria-hidden="true" />
                </button>
                <div className="nav-dropdown" id={panelId} hidden={!open}>
                  {children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={closeMenus}
                      aria-current={
                        pathname === child.href ? "page" : undefined
                      }
                    >
                      <strong>{child.label}</strong>
                      {child.description && (
                        <span className="nav-description">
                          {child.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <Link className="header-cta" href="/contacts" onClick={closeMenus}>
            Записаться
          </Link>
        </nav>
      </div>
    </header>
  );
}
