import styles from "./Home.module.css";

const partners = [
  "USC Annenberg",
  "GenBTV",
  "The Voice",
  "NHS",
  "Ministry of Defence",
  "Eastside Community Heritage",
  "KCL",
  "Morgan Stanley",
];

export function PartnersBar() {
  return (
    <section className={styles.partners}>
      <h2>Partners and collaborators</h2>
      <ul>
        {partners.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
