import { useState } from 'react';
import type { QuestTask } from '../data/types';
import { useStore } from '../store';
import { config } from '../data/config';
import { cropById } from '../data/crops';
import { Inline } from './Markup';
import { CropView } from './CropView';
import { HorizonView } from './HorizonView';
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

  const cropList = (task.answerCrops ?? [])
    .map((id) => cropById[id])
    .filter(Boolean);
  const hasVisual = cropList.length > 0 || !!task.horizonLines;

  // The detail fragment is meant as confirmation of "yes, you found it" — so by
  // default it appears only WITH the answer, never before (a teenager would
  // otherwise hunt the phone, not the 67 m² canvas). The flag flips this.
  const revealVisualWithAnswer = hasVisual && config.revealCropsWithAnswer;
  const showVisualImmediately = hasVisual && !config.revealCropsWithAnswer;
  const hasRevealButton = !!task.answer || revealVisualWithAnswer;

  const visual = (
    <>
      {task.horizonLines && (
        <figure className={styles.crop}>
          <HorizonView
            image={task.horizonLines.image}
            left={task.horizonLines.left}
            right={task.horizonLines.right}
          />
          <figcaption className={styles.cropCap}>{task.horizonLines.caption}</figcaption>
        </figure>
      )}
      {cropList.map((c) => (
        <figure key={c.id} className={styles.crop}>
          <CropView image={c.image} x={c.x} y={c.y} zoom={c.zoom} w={c.w} h={c.h} alt={c.caption} />
          <figcaption className={styles.cropCap}>{c.caption}</figcaption>
        </figure>
      ))}
    </>
  );

  return (
    <div className={`${styles.task} ${done ? styles.taskDone : ''}`}>
      <p className={styles.prompt}>
        <Inline text={task.prompt} />
      </p>

      <div className={styles.row}>
        {scored && <span className={styles.points}>{task.points} очков</span>}
        {hasRevealButton && (
          <button
            className={styles.reveal}
            onClick={() => setRevealed((v) => !v)}
            aria-expanded={revealed}
          >
            {revealed ? 'Скрыть ответ' : 'Показать ответ'}
          </button>
        )}
      </div>

      {revealed && (
        <div className={styles.answer}>
          {task.answer && <Inline text={task.answer} />}
          {revealVisualWithAnswer && visual}
        </div>
      )}

      {showVisualImmediately && <div className={styles.answer}>{visual}</div>}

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
