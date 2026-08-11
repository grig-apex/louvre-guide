import { stops, infoScreens, totalPoints, rankFor, wingLabel } from '../data/route';
import { useStore } from '../store';
import styles from './Home.module.css';

export function Home({ navigate }: { navigate: (to: string) => void }) {
  const { mode, score, stopComplete, stopProgress, reset } = useStore();
  const rank = rankFor(score);

  const onReset = () => {
    if (confirm('Сбросить весь прогресс и очки? Это нельзя отменить.')) reset();
  };

  return (
    <div className="container">
      <h1 className={styles.h1}>Гид по Лувру</h1>
      <p className={styles.sub}>
        Восемь остановок, ~3 часа. Оффлайн — работает без сети в залах.
      </p>

      {mode === 'quest' && (
        <div className={styles.scoreCard}>
          <div className={styles.scoreBig}>
            {score}
            <span className={styles.scoreMax}> / {totalPoints}</span>
          </div>
          <div className={styles.rank}>{rank.title}</div>
        </div>
      )}

      <ol className={styles.list}>
        {stops.map((stop) => {
          const complete = stopComplete(stop.id);
          const prog = stopProgress(stop.id);
          return (
            <li key={stop.id}>
              <button className={styles.stop} onClick={() => navigate(`/stop/${stop.id}`)}>
                <span className={styles.room}>{stop.rooms}</span>
                <span className={styles.stopMain}>
                  <span className={styles.stopTitle}>
                    <span className={styles.num}>{stop.id}.</span> {stop.title}
                  </span>
                  <span className={styles.meta}>
                    {wingLabel[stop.wing]} · {stop.level} этаж · {stop.minutes} мин
                    {mode === 'quest' && prog.total > 0 && (
                      <>
                        {' · '}
                        {prog.done}/{prog.total} заданий
                      </>
                    )}
                  </span>
                </span>
                {complete && (
                  <span className={styles.check} aria-label="пройдено">
                    ✓
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div className={styles.info}>
        {infoScreens.map((s) => (
          <button key={s.id} className={styles.infoBtn} onClick={() => navigate(`/info/${s.id}`)}>
            {s.title}
          </button>
        ))}
        <button className={styles.infoBtn} onClick={() => navigate('/about-images')}>
          Об изображениях
        </button>
      </div>

      {mode === 'quest' && (
        <button className={styles.reset} onClick={onReset}>
          Сбросить прогресс
        </button>
      )}
    </div>
  );
}
