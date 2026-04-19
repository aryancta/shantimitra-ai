"use client";

import { useEffect, useState } from "react";

const NS = "shantimitra_ai";

export function useLocalState<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean] {
  const fullKey = `${NS}.${key}`;
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      // ignore
    }
  }, [fullKey, value, hydrated]);

  return [value, setValue, hydrated];
}

export const KEYS = {
  apiKeys: "api_keys",
  sessions: "sessions",
  sessionId: "anon_session_id",
  language: "lang_pref",
  onboarded: "onboarded",
};

export interface ApiKeyState {
  geminiKey: string;
  groqKey: string;
  hfKey: string;
}

export const DEFAULT_API_KEYS: ApiKeyState = { geminiKey: "", groqKey: "", hfKey: "" };

export function getStoredApiKeys(): ApiKeyState {
  if (typeof window === "undefined") return DEFAULT_API_KEYS;
  try {
    const raw = window.localStorage.getItem(`${NS}.${KEYS.apiKeys}`);
    if (!raw) return DEFAULT_API_KEYS;
    return { ...DEFAULT_API_KEYS, ...(JSON.parse(raw) as ApiKeyState) };
  } catch {
    return DEFAULT_API_KEYS;
  }
}
