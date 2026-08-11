import { useState } from 'react';
import { crops, monaLisaHorizon } from '../data/crops';
import type { Crop } from '../data/types';
import { CropView } from '../components/CropView';
import { HorizonView } from '../components/HorizonView';
import styles from './CropsPage.module.css';

// Debug-only tuner (not in main navigation). Adjust x/y/zoom for each fragment
// and the Mona Lisa horizon lines, then "Копировать" the literal to paste back
// into src/data/crops.ts. Coordinates are eyeballed by a human here.

function num(n: number, d = 2) {
  return n.toFixed(d);
}

async function copy(text: string, onDone: () => void) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for non-secure contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  onDone();
}

function CropTuner({ crop }: { crop: Crop }) {
  const [x, setX] = useState(crop.x);
  const [y, setY] = useState(crop.y);
  const [zoom, setZoom] = useState(crop.zoom);
  const [copied, setCopied] = useState(false);

  const literal =
    `{ id: '${crop.id}', image: '${crop.image}', ` +
    `x: ${num(x)}, y: ${num(y)}, zoom: ${num(zoom, 1)}, ` +
    `w: ${crop.w}, h: ${crop.h}, caption: '${crop.caption}' },`;

  return (
    <div className={styles.card}>
      <div className={styles.preview}>
        <CropView image={crop.image} x={x} y={y} zoom={zoom} w={crop.w} h={crop.h} alt={crop.caption} />
      </div>
      <div className={styles.controls}>
        <div className={styles.id}>{crop.id}</div>
        <label className={styles.slider}>
          x <span>{num(x)}</span>
          <input type="range" min={0} max={1} step={0.005} value={x} onChange={(e) => setX(+e.target.value)} />
        </label>
        <label className={styles.slider}>
          y <span>{num(y)}</span>
          <input type="range" min={0} max={1} step={0.005} value={y} onChange={(e) => setY(+e.target.value)} />
        </label>
        <label className={styles.slider}>
          zoom <span>{num(zoom, 1)}</span>
          <input type="range" min={1} max={8} step={0.1} value={zoom} onChange={(e) => setZoom(+e.target.value)} />
        </label>
        <button className={styles.copy} onClick={() => copy(literal, () => { setCopied(true); setTimeout(() => setCopied(false), 1200); })}>
          {copied ? 'Скопировано ✓' : 'Копировать координаты'}
        </button>
      </div>
    </div>
  );
}

function HorizonTuner() {
  const [left, setLeft] = useState(monaLisaHorizon.left);
  const [right, setRight] = useState(monaLisaHorizon.right);
  const [copied, setCopied] = useState(false);

  const literal =
    `export const monaLisaHorizon: HorizonLines = {\n` +
    `  image: '${monaLisaHorizon.image}',\n` +
    `  left: ${num(left)},\n  right: ${num(right)},\n` +
    `  caption: '${monaLisaHorizon.caption}',\n};`;

  return (
    <div className={styles.card}>
      <div className={styles.preview}>
        <HorizonView image={monaLisaHorizon.image} left={left} right={right} />
      </div>
      <div className={styles.controls}>
        <div className={styles.id}>monaLisaHorizon</div>
        <label className={styles.slider}>
          left (слева) <span>{num(left)}</span>
          <input type="range" min={0} max={1} step={0.005} value={left} onChange={(e) => setLeft(+e.target.value)} />
        </label>
        <label className={styles.slider}>
          right (справа) <span>{num(right)}</span>
          <input type="range" min={0} max={1} step={0.005} value={right} onChange={(e) => setRight(+e.target.value)} />
        </label>
        <button className={styles.copy} onClick={() => copy(literal, () => { setCopied(true); setTimeout(() => setCopied(false), 1200); })}>
          {copied ? 'Скопировано ✓' : 'Копировать координаты'}
        </button>
      </div>
    </div>
  );
}

export function CropsPage() {
  return (
    <div className="container">
      <h1 style={{ marginTop: 24 }}>/crops — подгонка кадров</h1>
      <p style={{ color: 'var(--text-dim)' }}>
        Двигай ползунки, пока кадр не сядет по центру фрагмента, затем «Копировать
        координаты» и вставь строку в <code>src/data/crops.ts</code>. Страница не
        в основной навигации.
      </p>

      <h2 style={{ marginTop: 24 }}>Горизонт Моны Лизы</h2>
      <HorizonTuner />

      <h2 style={{ marginTop: 24 }}>Фрагменты ({crops.length})</h2>
      <div className={styles.grid}>
        {crops.map((c) => (
          <CropTuner key={c.id} crop={c} />
        ))}
      </div>
    </div>
  );
}
