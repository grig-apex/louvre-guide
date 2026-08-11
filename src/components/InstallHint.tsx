import { useEffect, useState } from 'react';
import styles from './InstallHint.module.css';

const DISMISS_KEY = 'louvre.installHint.dismissed';

type Platform = 'ios' | 'android' | 'other';

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  // iPadOS 13+ reports as Mac; check for touch to catch it.
  const isIOS =
    /iphone|ipad|ipod/i.test(ua) ||
    (/macintosh/i.test(ua) && 'ontouchend' in document);
  if (isIOS) return 'ios';
  if (/android/i.test(ua)) return 'android';
  return 'other';
}

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari
    (navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

export function InstallHint() {
  const [show, setShow] = useState(false);
  const [platform, setPlatform] = useState<Platform>('other');

  useEffect(() => {
    if (isStandalone()) return; // already installed — nothing to prompt
    if (localStorage.getItem(DISMISS_KEY)) return;
    setPlatform(detectPlatform());
    setShow(true);
  }, []);

  if (!show) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setShow(false);
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label="Установка на домашний экран">
      <div className={styles.sheet}>
        <h2 className={styles.title}>Добавьте на домашний экран</h2>
        <p className={styles.lede}>
          Так гид откроется без браузера и будет работать в залах без сети.
        </p>

        {platform === 'ios' && (
          <ol className={styles.steps}>
            <li>
              Нажмите кнопку <b>«Поделиться»</b> внизу Safari — квадрат со стрелкой вверх&nbsp;↑.
            </li>
            <li>
              Пролистайте и выберите <b>«На экран „Домой“»</b>.
            </li>
            <li>
              Нажмите <b>«Добавить»</b> — появится иконка «Лувр».
            </li>
          </ol>
        )}

        {platform === 'android' && (
          <ol className={styles.steps}>
            <li>
              Откройте меню Chrome — <b>три точки</b> справа вверху&nbsp;⋮.
            </li>
            <li>
              Выберите <b>«Установить приложение»</b> или <b>«Добавить на главный экран»</b>.
            </li>
            <li>
              Подтвердите — появится иконка «Лувр».
            </li>
          </ol>
        )}

        {platform === 'other' && (
          <ol className={styles.steps}>
            <li>Откройте это на телефоне в Safari (iPhone) или Chrome (Android).</li>
            <li>В меню браузера выберите «Добавить на главный экран».</li>
          </ol>
        )}

        <button className={styles.ok} onClick={dismiss}>
          Понятно
        </button>
      </div>
    </div>
  );
}
