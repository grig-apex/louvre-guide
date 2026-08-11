import { infoScreens } from '../data/route';
import { Prose } from '../components/Markup';
import styles from './StopPage.module.css';

export function InfoPage({ id }: { id: string }) {
  const screen = infoScreens.find((s) => s.id === id);
  if (!screen) {
    return (
      <div className="container">
        <p style={{ marginTop: 40 }}>Раздел не найден.</p>
      </div>
    );
  }
  return (
    <div className="container">
      <header className={styles.head}>
        <h1 className={styles.title} style={{ marginTop: 16 }}>
          {screen.title}
        </h1>
      </header>
      <section className={styles.body}>
        <Prose text={screen.body.join('\n\n')} />
      </section>
    </div>
  );
}
