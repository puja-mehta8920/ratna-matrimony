import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { z } from "zod";

import { canOpenProfile, remainingFreeViews } from "@/lib/profile-access";

type DemoState = {
  signedIn: boolean;
  membership: string;
  shortlisted: string[];
  viewed: string[];
  interests: string[];
  completion: number;
};

type DemoContextValue = DemoState & {
  remainingViews: number | null;
  toggleShortlist: (profileId: string) => void;
  registerProfileView: (profileId: string) => boolean;
  canView: (profileId: string) => boolean;
  expressInterest: (profileId: string) => void;
  signIn: () => void;
  logout: () => void;
  activatePlan: (planName: string) => void;
  setCompletion: (value: number) => void;
};

const initialState: DemoState = {
  signedIn: false,
  membership: "Free",
  shortlisted: [],
  viewed: [],
  interests: [],
  completion: 72,
};

const storedStateSchema = z.object({
  signedIn: z.boolean().catch(false),
  membership: z.string().catch("Free"),
  shortlisted: z.string().array().catch([]),
  viewed: z.string().array().catch([]),
  interests: z.string().array().catch([]),
  completion: z.number().catch(72),
});

const DemoContext = createContext<DemoContextValue | null>(null);
const STORAGE_KEY = "shadiwebsite-demo-state";

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setState(storedStateSchema.parse(JSON.parse(stored)));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (storageReady) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, storageReady]);

  const value = useMemo<DemoContextValue>(
    () => ({
      ...state,
      remainingViews: remainingFreeViews(state.membership, state.viewed),
      toggleShortlist: (profileId) =>
        setState((current) => ({
          ...current,
          shortlisted: current.shortlisted.includes(profileId)
            ? current.shortlisted.filter((id) => id !== profileId)
            : [...current.shortlisted, profileId],
        })),
      canView: (profileId) => canOpenProfile(state.membership, state.viewed, profileId),
      registerProfileView: (profileId) => {
        if (!canOpenProfile(state.membership, state.viewed, profileId)) return false;
        if (!state.viewed.includes(profileId)) {
          setState((current) => ({ ...current, viewed: [...current.viewed, profileId] }));
        }
        return true;
      },
      expressInterest: (profileId) =>
        setState((current) => ({
          ...current,
          interests: current.interests.includes(profileId)
            ? current.interests.filter((id) => id !== profileId)
            : [...current.interests, profileId],
        })),
      signIn: () => setState((current) => ({ ...current, signedIn: true })),
      logout: () => setState((current) => ({ ...current, signedIn: false })),
      activatePlan: (planName) =>
        setState((current) => ({ ...current, membership: planName, signedIn: true })),
      setCompletion: (completion) => setState((current) => ({ ...current, completion })),
    }),
    [state],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used within DemoProvider");
  return context;
}
