import Link from "next/link";
import { menuLinks, siteName } from "@/lib/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.siteName}>
          {siteName}
        </Link>
        <nav aria-label="Main">
          <ul className={styles.menu}>
            {menuLinks.map(({ label, href }) => (
              <li key={href}>
                {/* A plain link keeps "#" links on the current page, even on "page not found". */}
                {href.startsWith("#") ? (
                  <a href={href}>{label}</a>
                ) : (
                  <Link href={href}>{label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
