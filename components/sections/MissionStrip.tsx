import styles from "./Home.module.css";

const pillars = [
  {
    title: "Inspiration",
    description:
      "We encourage communities and institutions to question assumptions and use evidence to challenge racial inequality.",
  },
  {
    title: "Education",
    description:
      "Our research and programmes help people understand how policy affects Black communities across the UK.",
  },
  {
    title: "Empowerment",
    description:
      "We support emerging leaders to advocate for their communities and influence decisions that affect them.",
  },
];

export function MissionStrip() {
  return (
    <section className={styles.mission} aria-label="Our mission">
      {pillars.map(({ title, description }) => (
        <div key={title}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      ))}
    </section>
  );
}
