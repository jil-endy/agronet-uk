"use client"
import { useEffect, useState, Dispatch, SetStateAction } from "react"

/**
 * SSR-safe persistent state backed by localStorage.
 * First render uses `initial` (matches the server) to avoid hydration
 * mismatches, then rehydrates from storage after mount.
 */
export function usePersistentState<T>(
  key: string,
  initial: T
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [state, setState] = useState<T>(initial)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from storage once, on mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw != null) setState(JSON.parse(raw) as T)
    } catch {
      /* ignore corrupt/unavailable storage */
    }
    setHydrated(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  // Persist on change (only after hydration so we don't clobber stored data).
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch {
      /* ignore quota/unavailable storage */
    }
  }, [key, state, hydrated])

  return [state, setState, hydrated]
}
