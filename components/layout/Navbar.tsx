"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, UserRound, X } from "lucide-react";
import { areas } from "@/lib/areas";
import "./navbar.css";

const items: [string, string, [string, string][]][] = [
  [
    "About",
    "/about",
    [
      ["Our story", "/about#story"],
      ["Mission and vision", "/about#mission"],
      ["Team", "/about#team"],
      ["Governance", "/about#governance"],
    ],
  ],
  [
    "Research",
    "/research",
    [
      ["Publication library", "/research#library"],
      ["White papers", "/research?type=White+Paper#library"],
      ["Reports", "/research?type=Report#library"],
      ["Presentations", "/research?type=Presentation#library"],
    ],
  ],
  [
    "Policy areas",
    "/policy-areas",
    areas.map((a) => [a.title, "/policy-areas/" + a.slug]),
  ],
  [
    "Programmes",
    "/programmes",
    [
      ["Young People’s Advisory Group", "/programmes/ypag"],
      ["Future Global Leadership Programme", "/programmes/fglp"],
    ],
  ],
  ["Events", "/events", []],
  [
    "Media",
    "/media",
    [
      ["Podcasts", "/media#podcasts"],
      ["In the press", "/media#press"],
      ["Press enquiries", "/contact?type=press"],
    ],
  ],
];

export function Navbar() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    setActive("");
    setMobile(false);
    setHidden(false);
  }
  useEffect(() => {
    let last = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8 && y > 100) return;
      setHidden(y > 120 && y > last);
      last = y;
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
    };
  }, []);
  return (
    <header
      ref={header}
      className="masthead"
      data-hidden={hidden && !active && !mobile}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (active) {
            document.getElementById("toggle-" + active)?.focus();
            setActive("");
          } else if (mobile) {
            trigger.current?.focus();
            close();
          }
        }
      }}
    >
      <a className="skip-main" href="#main">
        Skip to content
      </a>
      <Link href="/" onClick={close}>
        <Image
          width={2000}
          height={700}
          className="mast-logo"
          src="/images/logo/logo.png"
          alt="The Black Policy Institute"
          priority
          unoptimized
        />
      </Link>
      <button
        ref={trigger}
        className="mast-toggle"
        aria-label="Menu"
        aria-expanded={mobile}
        aria-controls="main-menu"
        onClick={() => {
          setMobile(!mobile);
          setActive("");
        }}
      >
        {mobile ? <X /> : <Menu />}
      </button>
      <nav aria-label="Main" id="main-menu" data-open={mobile}>
        {items.map(([title, href, links]) => {
          const id = href.slice(1);
          const open = active === id;
          return (
            <div
              key={id}
              className="mast-group"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setActive("");
              }}
            >
              <Link
                className="mast-link"
                href={href}
                aria-current={path === href ? "page" : undefined}
                onClick={close}
              >
                {title}
              </Link>
              {links.length > 0 && (
                <>
                  <button
                    id={"toggle-" + id}
                    aria-controls={"menu-" + id}
                    aria-expanded={open}
                    aria-label={title + " submenu"}
                    onClick={() => setActive(open ? "" : id)}
                  >
                    <ChevronDown size={15} />
                  </button>
                  <div hidden={!open} className="mast-list" id={"menu-" + id}>
                    {links.map(([label, url]) => (
                      <Link href={url} key={url} onClick={close}>
                        {label}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
        <Link className="mast-contact" href="/contact" onClick={close}>
          Contact
        </Link>
        <Link className="mast-staff" href="/staff/design" onClick={close}>
          <UserRound aria-hidden="true" size={17} />
          Staff area
        </Link>
      </nav>
      <Link href="/work-with-us" className="mast-action" onClick={close}>
        Work with us <ArrowUpRight aria-hidden="true" size={19} />
      </Link>
    </header>
  );
}
