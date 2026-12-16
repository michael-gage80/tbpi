import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { publications } from "@/lib/publications";
import styles from "./Home.module.css";

function Print({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.print}
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <g>
        {Array.from({ length: 36 }, (_, i) => {
          if (index === 0) {
            return (
              <ellipse
                key={i}
                cx="200"
                cy="110"
                rx="186"
                ry="64"
                transform={`rotate(${i * 5} 200 110)`}
              />
            );
          }
          if (index === 1) {
            return (
              <path
                key={i}
                d={`M-20 ${16 + i * 8} Q100 ${365 - i * 11} 200 ${54 + i * 3} T420 ${-30 + i * 9}`}
              />
            );
          }
          return (
            <rect
              key={i}
              x={20 + i * 4}
              y={-70 + i * 4}
              width={360 - i * 8}
              height={360 - i * 8}
              transform={`rotate(${i * 4} 200 110)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function FeaturedPublications() {
  return (
    <section
      id="research"
      className={styles.research}
      aria-labelledby="research-title"
    >
      <div className={styles.heading}>
        <h2 id="research-title">Latest research</h2>
        <Link href="/research">
          All publications <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.publications}>
        {publications.slice(0, 3).map((pub, index) => {
          const docx = pub.file?.endsWith(".docx");
          return (
            <article key={pub.title}>
              <Print index={index} />
              <p className={styles.meta}>
                {pub.type} &nbsp; / &nbsp; {pub.date}
              </p>
              <h3>{pub.title}</h3>
              <p>{pub.author}</p>
              <a href={pub.file ?? "/research"} download={docx}>
                {docx
                  ? "Download DOCX"
                  : pub.file
                    ? "Read PDF"
                    : "View research"}
                <span className="sr-only"> — {pub.title}</span>
                {docx ? (
                  <Download aria-hidden="true" />
                ) : (
                  <ArrowUpRight aria-hidden="true" />
                )}
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
