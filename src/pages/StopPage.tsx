import { stops, wingLabel } from '../data/route';
import { useStore } from '../store';
import { Transition } from '../components/Transition';
import { Prose } from '../components/Markup';
import { QuestTaskView } from '../components/QuestTaskView';
import { ImageFigure } from '../components/ImageFigure';
import styles from './StopPage.module.css';

export function StopPage({
  id,
  navigate,
}: {
  id: number;
  navigate: (to: string) => void;
}) {
  const { mode } = useStore();
  const stop = stops.find((s) => s.id === id);

  if (!stop) {
    return (
      <div className="container">
        <p style={{ marginTop: 40 }}>Остановка не найдена.</p>
      </div>
    );
  }

  const prev = stops.find((s) => s.id === id - 1);
  const next = stops.find((s) => s.id === id + 1);

  return (
    <div className="container">
      <header className={styles.head}>
        <div className={styles.roomRow}>
          <span className={styles.roomLabel}>Зал</span>
          <span className={styles.room}>{stop.rooms}</span>
        </div>
        <h1 className={styles.title}>
          <span className={styles.num}>{stop.id}.</span> {stop.title}
        </h1>
        <p className={styles.meta}>
          {wingLabel[stop.wing]} · {stop.level} этаж · {stop.minutes} мин
        </p>
        {stop.priority && <p className={styles.priority}>★ {stop.priority}</p>}
      </header>

      {stop.transition && <Transition text={stop.transition} />}

      {stop.images && stop.images.length > 0 && (
        <section>
          {stop.images.map((img) => (
            <ImageFigure key={img.src} image={img} />
          ))}
        </section>
      )}

      {mode === 'adult' ? (
        <section className={styles.body}>
          <Prose text={stop.adult.join('\n\n')} />
        </section>
      ) : (
        <section className={styles.body}>
          {stop.quest.map((task, i) => (
            <QuestTaskView key={i} stopId={stop.id} index={i} task={task} />
          ))}
        </section>
      )}

      <nav className={styles.nav}>
        {prev ? (
          <button className={styles.navBtn} onClick={() => navigate(`/stop/${prev.id}`)}>
            ← {prev.id}. {prev.title}
          </button>
        ) : (
          <button className={styles.navBtn} onClick={() => navigate('/')}>
            ← На главную
          </button>
        )}
        {next ? (
          <button
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={() => navigate(`/stop/${next.id}`)}
          >
            {next.id}. {next.title} →
          </button>
        ) : (
          <button
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={() => navigate('/')}
          >
            Готово →
          </button>
        )}
      </nav>
    </div>
  );
}
