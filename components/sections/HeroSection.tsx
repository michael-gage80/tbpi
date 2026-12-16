"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import styles from "./HeroSection.module.css";

const navigation = [
  ["About", "/about"],
  ["Research", "#research"],
  ["Policy areas", "/policy-areas"],
  ["Programmes", "#programmes"],
  ["Events", "/events"],
  ["Media", "/media"],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className={styles.icon} aria-hidden="true" viewBox="0 0 24 24">
      <path d={diagonal ? "M5 19 19 5M6 5h13v13" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

function HomeHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={open ? styles.open : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link href="#top" onClick={() => setOpen(false)}>
        <Image
          className={styles.logo}
          src="/images/logo/logo.png"
          alt="The Black Policy Institute"
          width={2000}
          height={700}
          unoptimized
          priority
        />
      </Link>
      <button
        type="button"
        className={styles.menu}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="home-navigation"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
      <nav id="home-navigation" aria-label="Main">
        {navigation.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <Link className={styles.btn} href="/work-with-us">
        Work with us <Arrow diagonal />
      </Link>
    </header>
  );
}

function moveCollage(event: PointerEvent<HTMLDivElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const hero = event.currentTarget;
  hero.style.setProperty(
    "--x",
    String(event.clientX / window.innerWidth - 0.5),
  );
  hero.style.setProperty(
    "--y",
    String(event.clientY / hero.offsetHeight - 0.5),
  );
}

export function HeroSection() {
  return (
    <div
      id="top"
      className={styles.opening}
      onPointerMove={moveCollage}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--x");
        currentTarget.style.removeProperty("--y");
      }}
    >
      <a className={styles.skip} href="#intro">Skip to content</a>
      <HomeHeader />
      <section id="intro" tabIndex={-1} className={styles.poster}>
        <div className={styles.intro}>
          <div className={styles.label}>The Black Policy Institute</div>
          <h1>
            Black voices.
            <br />
            <em>
              Better policy.
              <svg
                viewBox="0 0 500 23"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 19 Q225 -8 496 12 Q245 5 108 19 L140 14 Z" />
              </svg>
            </em>
          </h1>
          <p>
            We drive racial equity across the UK through rigorous research,
            community empowerment and evidence-based policy.
          </p>
          <div className={styles.actions}>
            <Link className={`${styles.btn} ${styles.orange}`} href="#research">
              Explore research <Arrow />
            </Link>
            <Link className={`${styles.btn} ${styles.outline}`} href="/about">
              About us <Arrow diagonal />
            </Link>
          </div>
        </div>
        <div className={styles.art}>
          <Image
            src="/images/home/collage.png"
            alt="Print collage of Black Britons, a raised fist and the Palace of Westminster"
            width={1254}
            height={1254}
            unoptimized
            priority
          />
        </div>
      </section>
    </div>
  );
}
