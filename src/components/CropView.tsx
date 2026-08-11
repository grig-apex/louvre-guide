import type { CSSProperties } from 'react';
import styles from './CropView.module.css';

// CSS-only crop: one source image, shown zoomed and offset so the normalized
// point (x, y) sits at the center of a square viewport. No image slicing.
//
// Math (viewport is a square of side S, aspect r = h/w):
//   img width  = zoom * S               → left = (0.5 - x*zoom) * S
//   img height = zoom * S * r           → top  = (0.5 - y*zoom*r) * S
// left/top percentages are relative to the square viewport (width = height = S).

export function CropView({
  image,
  x,
  y,
  zoom,
  w,
  h,
  alt = '',
}: {
  image: string;
  x: number;
  y: number;
  zoom: number;
  w: number;
  h: number;
  alt?: string;
}) {
  const r = h / w;
  const style = {
    '--x': x,
    '--y': y,
    '--zoom': zoom,
    '--r': r,
  } as CSSProperties;
  return (
    <div className={styles.box}>
      <img className={styles.img} style={style} src={image} alt={alt} decoding="async" />
    </div>
  );
}
