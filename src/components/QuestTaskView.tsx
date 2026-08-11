import { useState } from 'react';
import type { QuestTask } from '../data/types';
import { useStore } from '../store';
import { Inline } from './Markup';
import styles from './QuestTaskView.module.css';

export function QuestTaskView({
  stopId,
  index,
  task,
}: {
  stopId: number;
  index: number;
  task: QuestTask;
}) {
  const { isDone, toggleTask } = useStore();
  const [revealed, setRevealed] = useState(false);

  // Flavor facts: distinct block, no points, no spoiler.
  if (task.kind === 'fact') {
    return (
      <div className={styles.fact}>
        <Inline text={task.prompt} />
      </div>
    );
  }

  // Photo challenges: optional, un-scored.
  if (task.kind === 'photo') {
    return (
      <div className={styles.photo}>
        <span className={styles.photoBadge}>📷 Фото-челлендж</span>
        <p className={styles.prompt}>
          <Inline text={task.prompt} />
        </p>
      </div>
    );
  }

  const scored = task.points > 0;
  const done = scored && isDone(stopId, index);

  return (
    <div className={`${styles.task} ${done ? styles.taskDone : ''}`}>
      <p className={styles.prompt}>
        <Inline text={task.prompt} />
      </p>

      <div className={styles.row}>
        {scored && <span className={styles.points}>{task.points} очков</span>}
        {task.answer && (
          <button
            className={styles.reveal}
            onClick={() => setRevealed((v) => !v)}
            aria-expanded={revealed}
          >
            {revealed ? 'Скрыть ответ' : 'Показать ответ'}
          </button>
        )}
      </div>

      {task.answer && revealed && (
        <div className={styles.answer}>
          <Inline text={task.answer} />
        </div>
      )}

      {scored && (
        <button
          className={`${styles.credit} ${done ? styles.creditDone : ''}`}
          onClick={() => toggleTask(stopId, index)}
          aria-pressed={done}
        >
          <span className={styles.check} aria-hidden="true">
            {done ? '✓' : ''}
          </span>
          {done ? `Засчитано +${task.points}` : `Засчитать +${task.points}`}
        </button>
      )}
    </div>
  );
}
