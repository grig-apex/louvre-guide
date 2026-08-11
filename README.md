# Гид по Лувру — оффлайн-PWA

Двухрежимный (взрослый / квест) оффлайн-гид по Лувру на русском. Vite + React +
TypeScript, PWA через `vite-plugin-pwa` (Workbox). Весь контент — в бандле, ноль
сетевых запросов после установки.

## Разработка

```bash
npm install --cache /tmp/louvre-npm-cache   # общий npm-кэш повреждён (root-owned)
npm run dev        # локальный сервер
npm run build      # tsc + vite build → dist/
npm run preview    # предпросмотр production-сборки
npm run icons      # перегенерировать PWA-иконки из SVG (public/icons/)
```

## Деплой

GitHub `grig-apex/louvre-guide` → Netlify (build: `npm run build`, publish:
`dist`, см. `netlify.toml`). Push в `main` авто-деплоится.

## Фазы

1. **Текст** — весь контент, режимы, навигация, очки, оффлайн. Без картинок. ← *текущая*
2. **Изображения** — полные картинки к остановкам (WebP), `CREDITS.md`.
3. **Фрагменты-ответы** — CSS-кадры деталей, раскрываются по тапу; страница `/crops`.

Контент — `louvre-guide-content.md`, разобран в `src/data/route.ts` (не редактировать
тексты). Поведенческие флаги — `src/data/config.ts`.
