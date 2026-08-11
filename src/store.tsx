import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { stops } from './data/route';

export type Mode = 'adult' | 'quest';

const MODE_KEY = 'louvre.mode';
const PROGRESS_KEY = 'louvre.progress.v1';

/** Stable key for one quest task: "<stopId>:<taskIndex>". */
export function taskKey(stopId: number, index: number): string {
  return `${stopId}:${index}`;
}

// Every scored task in the route (points > 0). Used to derive score and the
// per-stop "пройдено" mark.
const scoredKeys = new Set<string>(
  stops.flatMap((s) =>
    s.quest
      .map((t, i) => ({ t, i }))
      .filter(({ t }) => t.points > 0)
      .map(({ i }) => taskKey(s.id, i)),
  ),
);

const pointsByKey = new Map<string, number>(
  stops.flatMap((s) =>
    s.quest.map((t, i) => [taskKey(s.id, i), t.points] as const),
  ),
);

type Store = {
  mode: Mode;
  setMode: (m: Mode) => void;
  toggleMode: () => void;

  /** Set of done task keys. */
  done: Set<string>;
  toggleTask: (stopId: number, index: number) => void;
  isDone: (stopId: number, index: number) => boolean;

  score: number;
  /** How many scored tasks in a stop are done, and how many exist. */
  stopProgress: (stopId: number) => { done: number; total: number };
  stopComplete: (stopId: number) => boolean;

  reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

function loadMode(): Mode {
  return localStorage.getItem(MODE_KEY) === 'quest' ? 'quest' : 'adult';
}

function loadDone(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as unknown;
    if (Array.isArray(arr)) return new Set(arr.filter((x) => typeof x === 'string'));
  } catch {
    /* corrupt storage — start clean */
  }
  return new Set();
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(loadMode);
  const [done, setDone] = useState<Set<string>>(loadDone);

  useEffect(() => {
    localStorage.setItem(MODE_KEY, mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...done]));
  }, [done]);

  const setMode = useCallback((m: Mode) => setModeState(m), []);
  const toggleMode = useCallback(
    () => setModeState((m) => (m === 'adult' ? 'quest' : 'adult')),
    [],
  );

  const toggleTask = useCallback((stopId: number, index: number) => {
    const key = taskKey(stopId, index);
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const isDone = useCallback(
    (stopId: number, index: number) => done.has(taskKey(stopId, index)),
    [done],
  );

  const score = useMemo(() => {
    let total = 0;
    for (const key of done) {
      if (scoredKeys.has(key)) total += pointsByKey.get(key) ?? 0;
    }
    return total;
  }, [done]);

  const stopProgress = useCallback(
    (stopId: number) => {
      const stop = stops.find((s) => s.id === stopId);
      if (!stop) return { done: 0, total: 0 };
      let d = 0;
      let total = 0;
      stop.quest.forEach((t, i) => {
        if (t.points <= 0) return;
        total += 1;
        if (done.has(taskKey(stopId, i))) d += 1;
      });
      return { done: d, total };
    },
    [done],
  );

  const stopComplete = useCallback(
    (stopId: number) => {
      const { done: d, total } = stopProgress(stopId);
      return total > 0 && d === total;
    },
    [stopProgress],
  );

  const reset = useCallback(() => setDone(new Set()), []);

  const value = useMemo<Store>(
    () => ({
      mode,
      setMode,
      toggleMode,
      done,
      toggleTask,
      isDone,
      score,
      stopProgress,
      stopComplete,
      reset,
    }),
    [mode, setMode, toggleMode, done, toggleTask, isDone, score, stopProgress, stopComplete, reset],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
