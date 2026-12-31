import { CursorPointer01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { HUB_DISPLAY_NAME, HUB_MATCH_BUTTON } from "@/lib/site";
import styles from "./price-check.module.css";

/**
 * A drawing of the hub's address bar and button. The instruction next to
 * it is the real text, so this stays hidden from screen readers. Nothing
 * here is a link.
 */
export function HubSteps() {
  return (
    <div className={styles.browser} aria-hidden="true">
      <div className={styles.browserBar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.address}>
          <span className={styles.stepBadge}>1</span>
          {HUB_DISPLAY_NAME}
        </span>
      </div>
      <div className={styles.browserPage}>
        <span className={styles.fakeLogo} />
        <span className={styles.fakeNav}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.fakeButton}>
          <span className={styles.stepBadge}>2</span>
          {HUB_MATCH_BUTTON}
          <span className={styles.cursor}>
            <HugeiconsIcon
              icon={CursorPointer01Icon}
              size={26}
              strokeWidth={1.8}
            />
          </span>
        </span>
        <span className={styles.fakeLines}>
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}
