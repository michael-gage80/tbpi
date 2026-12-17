"use client";

import Image from "next/image";
import Link from "next/link";
import { type PointerEvent } from "react";
import collage from "@/public/images/home/collage.webp";
import styles from "./HeroSection.module.css";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className={styles.icon} aria-hidden="true" viewBox="0 0 24 24">
      <path d={diagonal ? "M5 19 19 5M6 5h13v13" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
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
      <section id="intro" tabIndex={-1} className={styles.poster}>
        <div className={styles.intro}>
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
            src={collage}
            alt="A Black woman looks ahead over contemporary civic buildings linked by flowing orange lines."
            sizes="(max-width: 760px) 95vw, 50vw"
            priority
          />
        </div>
      </section>
    </div>
  );
}
