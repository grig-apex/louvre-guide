import styles from './HorizonView.module.css';

// Mona Lisa horizon demo: the full painting with two horizontal lines at the
// (different) left and right horizon heights. Not a crop — the whole image with
// an SVG overlay. left/right are normalized y (0..1). A gap is left around the
// head so the two levels read as clearly offset.

export function HorizonView({
  image,
  left,
  right,
}: {
  image: string;
  left: number;
  right: number;
}) {
  return (
    <div className={styles.wrap}>
      <img className={styles.img} src={image} alt="" decoding="async" />
      <svg
        className={styles.overlay}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="0" y1={left * 100} x2="42" y2={left * 100} className={styles.line} />
        <line x1="58" y1={right * 100} x2="100" y2={right * 100} className={styles.line} />
      </svg>
    </div>
  );
}
