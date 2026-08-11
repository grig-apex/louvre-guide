// Debug page for tuning crop coordinates. Real implementation lands in Phase 3
// (grid of all fragments with x/y/zoom sliders + "copy coords"). It needs the
// images from Phase 2 to exist first. Not linked from the main navigation.

export function CropsPage() {
  return (
    <div className="container">
      <h1 style={{ marginTop: 24 }}>/crops</h1>
      <p style={{ color: 'var(--text-dim)' }}>
        Отладочная страница фрагментов появится в фазе 3, когда будут изображения
        (фаза 2). Сейчас нечего кадрировать.
      </p>
    </div>
  );
}
