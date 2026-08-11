import { credits } from '../data/credits';
import styles from './AboutImages.module.css';

// License compliance screen. CC BY images require visible attribution; PD/CC0
// are listed too for transparency. Source links open the Commons file page
// (only relevant when online — offline they simply won't load).

export function AboutImages() {
  return (
    <div className="container">
      <h1 className={styles.h1}>Об изображениях</h1>
      <p className={styles.lede}>
        Живопись — репродукции произведений в общественном достоянии. Фотографии
        скульптур — под лицензиями CC0, PD или CC BY; для CC BY указан автор.
        Все файлы взяты с Wikimedia Commons.
      </p>
      <ul className={styles.list}>
        {credits.map((c) => (
          <li key={c.slug} className={styles.item}>
            <img className={styles.thumb} src={`/images/${c.slug}.webp`} alt="" loading="lazy" />
            <div className={styles.meta}>
              <div className={styles.work}>{c.work}</div>
              <div className={styles.author}>{c.author}</div>
              <div className={styles.lic}>
                {c.license}
                {c.attributionRequired && <span className={styles.req}> · требует указания автора</span>}
              </div>
              <a className={styles.src} href={c.source} target="_blank" rel="noreferrer">
                Источник на Wikimedia Commons
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
