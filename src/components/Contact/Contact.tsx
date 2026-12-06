import type { ILink } from "../../types/content";
import { getExternalLinkProps } from "../../utils/link";
import styles from "./Contact.module.css";

export function Contact({ links }: { links: ILink[] }) {
  return (
    <ul className={styles.list}>
      {links.map(({ label, href, isExternal }) => {
        const { linkProps } = getExternalLinkProps({ isExternal });

        return (
          <li key={href}>
            <a className={styles.link} href={href} {...linkProps}>
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
