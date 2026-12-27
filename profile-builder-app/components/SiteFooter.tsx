import { contactId, siteName } from "@/lib/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer id={contactId} className={styles.footer}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>Contact</h2>
        <p>{siteName}</p>
      </div>
    </footer>
  );
}
