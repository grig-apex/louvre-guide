// Single place for behavioural flags the author may want to flip on-site.

export const config = {
  // Phase 3: reveal cropped detail images together with the quest answer, not
  // before. Rationale in the brief: if the detail is on screen immediately, a
  // teenager finds the dog on the phone instead of on the 67 m² canvas, and the
  // point of the task is lost. Flip to false to show crops immediately.
  revealCropsWithAnswer: true,
} as const;
