import styles from "./Home.module.css";

const stats = [
  ["People reached", "2,500+"],
  ["FGLP fellows", "36"],
  ["Institutional partners", "10+"],
  ["Publications", "8+"],
];

export function ImpactNumbers() {
  return (
    <dl className={styles.figures} aria-label="Our impact">
      {stats.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
