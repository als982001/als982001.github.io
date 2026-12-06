import type { IGrowthItem } from "../../types/content";
import { getExternalLinkProps } from "../../utils/link";
import styles from "./Growth.module.css";

export function Growth({ items }: { items: IGrowthItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ title, description, link }) => {
        const { linkProps } = getExternalLinkProps({
          isExternal: link?.isExternal ?? false,
        });

        return (
          <li key={title} className={styles.item}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>

            {link && (
              <a className={styles.link} href={link.href} {...linkProps}>
                {link.label} <span aria-hidden="true">→</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
