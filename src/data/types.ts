// Data model for the guide. Content is authored in louvre-guide-content.md and
// transcribed verbatim into route.ts — do not rewrite or "improve" the texts.

export type Wing = 'denon' | 'sully' | 'richelieu';

/** A cropped detail of a full image, rendered via CSS transform (no slicing —
 *  one source file, many views). Coordinates tuned on the /crops page. */
export type Crop = {
  id: string;
  image: string; // same file as the full version, e.g. '/images/cana.webp'
  x: number; // 0..1, horizontal center of the crop
  y: number; // 0..1, vertical center of the crop
  zoom: number; // 2 = twice as close
  w: number; // intrinsic width of the source webp (for aspect ratio)
  h: number; // intrinsic height
  caption: string;
};

/** A pair of horizontal marker lines over an image (Mona Lisa horizon). */
export type HorizonLines = {
  image: string;
  // Normalized y positions (0..1) of the left and right horizon lines.
  left: number;
  right: number;
  caption: string;
};

export type ImageRef = {
  src: string; // path under /images, e.g. '/images/nike.webp'
  alt: string;
  w: number; // intrinsic width of the webp (for aspect-ratio / no layout shift)
  h: number; // intrinsic height
  eager?: boolean; // loading="eager" for the first two stops
};

export type QuestTask = {
  prompt: string;
  points: number; // 0 for un-scored photo challenges
  kind?: 'task' | 'photo' | 'fact'; // photo/fact are un-scored; fact = flavor note
  answer?: string; // revealed under a spoiler
  answerCrops?: string[]; // Crop ids revealed together with the answer (Phase 3)
  horizonLines?: HorizonLines; // Mona Lisa: SVG lines revealed with the answer
};

export type Stop = {
  id: number;
  title: string;
  wing: Wing;
  level: string; // '1', '0', '-1'
  rooms: string; // '711', '710–716'
  minutes: number;
  priority?: string; // short badge text, e.g. "Сюда — в первую очередь"
  transition?: string; // "→ Переход" block shown BEFORE this stop, both modes
  adult: string[]; // adult-mode paragraphs (may contain **bold** and subheads)
  quest: QuestTask[];
  images?: ImageRef[];
};

export type Rank = {
  min: number;
  max: number;
  title: string;
};

/** Standalone reference screens (logistics, reserve) — not scored stops. */
export type InfoScreen = {
  id: string;
  title: string;
  body: string[];
};
