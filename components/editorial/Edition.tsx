import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Action({
  href,
  children,
  inline = false,
}: {
  href: string;
  children: ReactNode;
  inline?: boolean;
}) {
  return (
    <Link className={inline ? "ed-link" : "ed-action"} href={href}>
      {children}
      {inline ? (
        <ArrowUpRight aria-hidden="true" />
      ) : (
        <ArrowRight aria-hidden="true" />
      )}
    </Link>
  );
}

export function Engraving({ pattern = 0 }: { pattern?: number }) {
  return (
    <svg
      className={"engraving plate-" + (pattern % 3)}
      viewBox="0 0 480 300"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1.6">
        {Array.from({ length: 48 }, (_, i) => {
          if (pattern % 3 === 0)
            return (
              <ellipse
                key={i}
                cx="240"
                cy="150"
                rx="220"
                ry="67"
                transform={`rotate(${i * 3.75} 240 150)`}
              />
            );
          if (pattern % 3 === 1)
            return (
              <path
                key={i}
                d={`M-20 ${i * 9} Q118 ${437 - 9 * i} 240 ${76 + 3 * i}T500 ${i * 10 - 100}`}
              />
            );
          return (
            <rect
              key={i}
              x={30 + i * 3.6}
              y={-60 + i * 3.6}
              width={420 - i * 7.2}
              height={420 - i * 7.2}
              transform={`rotate(${i * 3} 240 150)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function Lead({
  title,
  intro,
  art,
  children,
}: {
  title: ReactNode;
  intro?: string;
  art?: string | number;
  children?: ReactNode;
}) {
  return (
    <section className={"ed-lead " + (art === undefined ? "ed-plain" : "")}>
      <div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
      {typeof art === "string" ? (
        <Image
          src={"/images/editorial/" + art + ".png"}
          width={1536}
          height={1024}
          alt=""
          priority
          sizes="(max-width:760px) 95vw, 46vw"
        />
      ) : art !== undefined ? (
        <Engraving pattern={art} />
      ) : null}
    </section>
  );
}

export function Block({
  title,
  children,
  id,
  tone = "",
  wide = false,
}: {
  title: ReactNode;
  children: ReactNode;
  id?: string;
  tone?: "paper" | "ink" | "";
  wide?: boolean;
}) {
  return (
    <section id={id} className={`ed-block ${tone} ${wide ? "wide" : ""}`}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export function Endnote({
  title,
  href,
  label,
}: {
  title: string;
  href: string;
  label: string;
}) {
  return (
    <section className="ed-end">
      <h2>{title}</h2>
      <Action href={href}>{label}</Action>
    </section>
  );
}
