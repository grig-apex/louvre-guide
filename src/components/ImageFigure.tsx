import type { ImageRef } from '../data/types';
import { creditBySlug } from '../data/credits';
import styles from './ImageFigure.module.css';

// Renders a stop image with intrinsic width/height (no layout shift) and a
// caption. CC BY images MUST show attribution; PD/CC0 show a lighter note.
function slugOf(src: string): string {
  return src.replace(/^.*\//, '').replace(/\.webp$/, '');
}

export function ImageFigure({ image }: { image: ImageRef }) {
  const credit = creditBySlug[slugOf(image.src)];
  return (
    <figure className={styles.figure}>
      <img
        className={styles.img}
        src={image.src}
        alt={image.alt}
        width={image.w}
        height={image.h}
        loading={image.eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {credit && (
        <figcaption className={styles.cap}>
          {credit.attributionRequired ? (
            <>
              {credit.author} · {credit.license}
            </>
          ) : (
            <>{credit.license}</>
          )}
        </figcaption>
      )}
    </figure>
  );
}
