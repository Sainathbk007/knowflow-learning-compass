import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { defaultProfile, initialMaterials, initialNotifications, initialTasks } from "@/data/mock";
import type { AgentRun, AppNotification, LearningTask, Material, Profile, QuizResult } from "@/lib/types";

const STORAGE_KEY = "knowflow-state-v1";

interface PersistedState {
  profile: Profile;
  materials: Material[];
  tasks: LearningTask[];
  notifications: AppNotification[];
  quizHistory: QuizResult[];
  planUpdatedAt: string;
}

interface StoreValue extends PersistedState {
  agentRuns: AgentRun[];
  agentPanelOpen: boolean;
  askOpen: boolean;
  setAgentPanelOpen: (open: boolean) => void;
  setAskOpen: (open: boolean) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  addMaterial: (m: Material) => void;
  updateMaterial: (id: string, patch: Partial<Material>) => void;
  deleteMaterial: (id: string) => void;
  toggleTask: (id: string) => void;
  addTasks: (tasks: LearningTask[]) => void;
  markPlanUpdated: () => void;
  addQuizResult: (r: QuizResult) => void;
  notify: (n: Omit<AppNotification, "id" | "createdAt" | "read">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  /** Runs a visible agent task: steps advance one by one, then the run is marked done. */
  runAgent: (task: string, action: string, steps: string[], stepMs?: number) => Promise<void>;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const initialState = (): PersistedState => ({
  profile: defaultProfile,
  materials: initialMaterials,
  tasks: initialTasks,
  notifications: initialNotifications,
  quizHistory: [],
  planUpdatedAt: new Date(Date.now() - 2 * 3600_000).toISOString(),
});

const uid = () => Math.random().toString(36).slice(2, 10);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const [agentRuns, setAgentRuns] = useState<AgentRun[]>([]);
  const [agentPanelOpen, setAgentPanelOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const runQueue = useRef(Promise.resolve());

  // Restore saved state after hydration so server and first client render match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState((s) => ({ ...s, ...(JSON.parse(raw) as Partial<PersistedState>) }));
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  // Theme preference
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark =
        state.profile.theme === "dark" ||
        (state.profile.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.classList.toggle("dark", dark);
    };
    apply();
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, [state.profile.theme]);

  const patch = useCallback((fn: (s: PersistedState) => Partial<PersistedState>) => {
    setState((s) => ({ ...s, ...fn(s) }));
  }, []);

  const runAgent = useCallback(
    (task: string, action: string, steps: string[], stepMs = 650) => {
      const run = async () => {
        const id = uid();
        const make = (activeIdx: number): AgentRun => ({
          id,
          task,
          action,
          status: activeIdx >= steps.length ? "done" : "running",
          startedAt: new Date().toISOString(),
          steps: steps.map((label, i) => ({
            label,
            status: i < activeIdx ? "done" : i === activeIdx ? "active" : "pending",
          })),
        });
        setAgentRuns((runs) => [make(0), ...runs].slice(0, 8));
        for (let i = 1; i <= steps.length; i++) {
          await new Promise((r) => setTimeout(r, stepMs));
          setAgentRuns((runs) => runs.map((r) => (r.id === id ? { ...make(i), startedAt: r.startedAt } : r)));
        }
      };
      const next = runQueue.current.then(run);
      runQueue.current = next.catch(() => undefined);
      return next;
    },
    [],
  );

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      agentRuns,
      agentPanelOpen,
      askOpen,
      setAgentPanelOpen,
      setAskOpen,
      updateProfile: (p) => patch((s) => ({ profile: { ...s.profile, ...p } })),
      addMaterial: (m) => patch((s) => ({ materials: [m, ...s.materials] })),
      updateMaterial: (id, p) =>
        patch((s) => ({ materials: s.materials.map((m) => (m.id === id ? { ...m, ...p } : m)) })),
      deleteMaterial: (id) => patch((s) => ({ materials: s.materials.filter((m) => m.id !== id) })),
      toggleTask: (id) =>
        patch((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
      addTasks: (tasks) => patch((s) => ({ tasks: [...s.tasks, ...tasks] })),
      markPlanUpdated: () => patch(() => ({ planUpdatedAt: new Date().toISOString() })),
      addQuizResult: (r) => patch((s) => ({ quizHistory: [r, ...s.quizHistory].slice(0, 20) })),
      notify: (n) =>
        patch((s) => ({
          notifications: [{ ...n, id: uid(), createdAt: new Date().toISOString(), read: false }, ...s.notifications],
        })),
      markNotificationRead: (id) =>
        patch((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      markAllNotificationsRead: () =>
        patch((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      dismissNotification: (id) =>
        patch((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
      runAgent,
      resetDemo: () => {
        window.localStorage.removeItem(STORAGE_KEY);
        setState(initialState());
        setAgentRuns([]);
      },
    }),
    [state, agentRuns, agentPanelOpen, askOpen, patch, runAgent],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export { uid };
