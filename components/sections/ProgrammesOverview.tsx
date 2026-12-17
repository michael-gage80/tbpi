import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Home.module.css";

const programmes = [
  {
    title: "Young People’s Advisory Group",
    description:
      "YPAG brings young people from across the UK together to put the priorities of Black communities on the national policy agenda.",
    href: "/programmes/ypag",
  },
  {
    title: "Future Global Leadership Programme",
    description:
      "In this three-day seminar, emerging leaders build the skills and networks to influence policy internationally.",
    href: "/programmes/fglp",
  },
];

export function ProgrammesOverview() {
  return (
    <section
      id="programmes"
      className={styles.programmes}
      aria-labelledby="programmes-title"
    >
      <h2 id="programmes-title">Our programmes</h2>
      <div>
        {programmes.map(({ title, description, href }) => (
          <Link href={href} key={href}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
