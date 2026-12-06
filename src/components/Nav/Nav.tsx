import { useEffect, useRef, useState } from "react";

import { SECTION_IDS } from "../../constants/sectionIds";
import type { INavItem } from "../../types/content";
import styles from "./Nav.module.css";

const MENU_ID = "site-nav-menu";

export function Nav({ name, items }: { name: string; items: INavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // 펼친 메뉴는 Escape로 닫고, 포커스를 메뉴 버튼으로 돌려준다
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      setIsOpen(false);

      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <a
          className={styles.name}
          href={`#${SECTION_IDS.about}`}
          onClick={handleClose}
        >
          {name}
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-label="메뉴 열기"
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          onClick={handleToggle}
        >
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        <ul
          id={MENU_ID}
          className={styles.menu}
          data-open={isOpen}
          aria-label="섹션 이동"
        >
          {items.map(({ label, targetId }) => (
            <li key={targetId}>
              <a
                className={styles.menuLink}
                href={`#${targetId}`}
                onClick={handleClose}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
