import type { Crop, HorizonLines } from './types';

// Cropped answer-details. One source webp, many views via CSS (see CropView).
// x/y = normalized center (0..1), zoom = magnification. Starting values are
// eyeball guesses — tune them on the /crops page and paste back here.
// w/h are the intrinsic dimensions of each source webp (all 900px wide).

export const crops: Crop[] = [
  // Брак в Кане (900x603)
  { id: 'cana-dog', image: '/images/cana.webp', x: 0.5, y: 0.86, zoom: 4, w: 900, h: 603, caption: 'Собака' },
  { id: 'cana-cat', image: '/images/cana.webp', x: 0.34, y: 0.9, zoom: 4.5, w: 900, h: 603, caption: 'Кошка' },
  { id: 'cana-musicians', image: '/images/cana.webp', x: 0.5, y: 0.62, zoom: 3, w: 900, h: 603, caption: 'Музыканты в центре' },
  { id: 'cana-hourglass', image: '/images/cana.webp', x: 0.5, y: 0.72, zoom: 4, w: 900, h: 603, caption: 'Фигура с песочными часами' },
  // Коронация Наполеона (900x566)
  { id: 'coronation-letizia', image: '/images/coronation.webp', x: 0.5, y: 0.33, zoom: 3.5, w: 900, h: 566, caption: 'Мать Наполеона на балконе' },
  // Плот «Медузы» (900x615)
  { id: 'medusa-apex', image: '/images/medusa.webp', x: 0.72, y: 0.3, zoom: 3, w: 900, h: 615, caption: 'Фигура на вершине, машущая тряпкой' },
  { id: 'medusa-sail', image: '/images/medusa.webp', x: 0.2, y: 0.24, zoom: 3, w: 900, h: 615, caption: 'Парус в левом верхнем углу' },
  // Свобода на баррикадах (900x720)
  { id: 'liberty-boy', image: '/images/liberty.webp', x: 0.63, y: 0.55, zoom: 3, w: 900, h: 720, caption: 'Мальчик с двумя пистолетами' },
  // Сидящий писец (900x1005)
  { id: 'scribe-eyes', image: '/images/scribe.webp', x: 0.5, y: 0.28, zoom: 3.5, w: 900, h: 1005, caption: 'Глаза Писца крупно' },
  // Большой Сфинкс из Таниса (900x734)
  { id: 'sphinx-cartouche', image: '/images/sphinx.webp', x: 0.55, y: 0.6, zoom: 3, w: 900, h: 734, caption: 'Картуши на Сфинксе' },
  // Амур и Психея (900x638)
  { id: 'canova-cross', image: '/images/canova.webp', x: 0.5, y: 0.4, zoom: 2.5, w: 900, h: 638, caption: 'Руки складываются в крест' },
  // Умирающий раб (900x1245)
  { id: 'michelangelo-rough', image: '/images/dying-slave.webp', x: 0.5, y: 0.82, zoom: 3, w: 900, h: 1245, caption: 'Необработанный участок мрамора' },
];

export const cropById: Record<string, Crop> = Object.fromEntries(
  crops.map((c) => [c.id, c]),
);

// Mona Lisa horizon: two horizontal lines at the (different) left/right horizon
// heights, revealed with the answer. left/right are normalized y (0..1).
// Tune on /crops. Per the content: the left horizon sits lower than the right.
export const monaLisaHorizon: HorizonLines = {
  image: '/images/monalisa.webp',
  left: 0.46,
  right: 0.4,
  caption: 'Горизонт: слева ниже, справа выше',
};
