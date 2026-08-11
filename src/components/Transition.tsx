import { Inline } from './Markup';
import styles from './Transition.module.css';

// "→ Переход" blocks. Shown in BOTH modes and visually set apart (border,
// different background): this is navigation people scan on the move, not prose
// they read. The string begins with its "→ …" heading line; some blocks also
// contain a "☕ Перерыв" heading (between stops 4 and 5).

export function Transition({ text }: { text: string }) {
  const paras = text.split(/\n\n+/);
  return (
    <aside className={styles.block} aria-label="Переход">
      {paras.map((para, i) => {
        const t = para.trim();
        if (t.startsWith('→')) {
          return (
            <p key={i} className={styles.heading}>
              {t}
            </p>
          );
        }
        if (t.startsWith('☕')) {
          return (
            <p key={i} className={styles.breakHeading}>
              {t}
            </p>
          );
        }
        return (
          <p key={i} className={styles.para}>
            <Inline text={para} />
          </p>
        );
      })}
    </aside>
  );
}
