import { useRoute } from './router';
import { useStore } from './store';
import { Home } from './pages/Home';
import { StopPage } from './pages/StopPage';
import { InfoPage } from './pages/InfoPage';
import { AboutImages } from './pages/AboutImages';
import { CropsPage } from './pages/CropsPage';
import { InstallHint } from './components/InstallHint';
import styles from './App.module.css';

function ModeToggle() {
  const { mode, setMode } = useStore();
  return (
    <div className={styles.toggle} role="tablist" aria-label="Режим">
      <button
        role="tab"
        aria-selected={mode === 'adult'}
        className={mode === 'adult' ? styles.toggleOn : styles.toggleOff}
        onClick={() => setMode('adult')}
      >
        Взрослый
      </button>
      <button
        role="tab"
        aria-selected={mode === 'quest'}
        className={mode === 'quest' ? styles.toggleOn : styles.toggleOff}
        onClick={() => setMode('quest')}
      >
        Квест
      </button>
    </div>
  );
}

export function App() {
  const { path, navigate, back } = useRoute();
  const { mode, score } = useStore();

  const isHome = path === '/';

  let page: React.ReactNode;
  const stopMatch = path.match(/^\/stop\/(\d+)$/);
  const infoMatch = path.match(/^\/info\/([\w-]+)$/);

  if (isHome) {
    page = <Home navigate={navigate} />;
  } else if (stopMatch) {
    page = <StopPage id={Number(stopMatch[1])} navigate={navigate} />;
  } else if (infoMatch) {
    page = <InfoPage id={infoMatch[1]} />;
  } else if (path === '/about-images') {
    page = <AboutImages />;
  } else if (path === '/crops') {
    page = <CropsPage />;
  } else {
    page = (
      <div className="container">
        <p style={{ marginTop: 40 }}>Страница не найдена.</p>
        <button className={styles.linkBtn} onClick={() => navigate('/')}>
          ← На главную
        </button>
      </div>
    );
  }

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.barInner}>
          {isHome ? (
            <span className={styles.brand}>Лувр</span>
          ) : (
            <button className={styles.back} onClick={back} aria-label="Назад">
              ← Назад
            </button>
          )}
          <ModeToggle />
          {mode === 'quest' ? (
            <button
              className={styles.score}
              onClick={() => navigate('/')}
              aria-label={`Очки: ${score}`}
            >
              {score}
            </button>
          ) : (
            <span className={styles.scorePlaceholder} />
          )}
        </div>
      </header>

      <main>{page}</main>

      <InstallHint />
    </>
  );
}
