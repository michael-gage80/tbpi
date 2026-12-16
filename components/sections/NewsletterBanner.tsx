import { NewsletterForm } from "@/components/NewsletterForm";
import styles from "./Home.module.css";

export function NewsletterBanner() {
  return (
    <section className={styles.newsletter}>
      <div>
        <h2>Policy Pulse</h2>
        <p>
          Get our latest research, policy analysis and programme news by email.
        </p>
      </div>
      <NewsletterForm variant="banner" />
    </section>
  );
}
