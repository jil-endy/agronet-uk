"use client"
import { createContext, useContext, useCallback, useEffect, ReactNode } from "react"
import { usePersistentState } from "@/lib/use-persistent-state"

export type Role = "consumer" | "farmer" | "b2b" | "enterprise" | "government" | "admin"

export interface AuthUser {
  id: string
  name: string
  email: string
  role: Role
  organisation?: string
  avatar?: string
}

interface AuthContextType {
  user: AuthUser | null
  hydrated: boolean
  isAuthenticated: boolean
  login: (email: string, role?: Role, name?: string) => AuthUser
  register: (data: { name: string; email: string; role: Role; organisation?: string }) => AuthUser
  logout: () => void
  updateUser: (patch: Partial<AuthUser>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const ROLE_LABEL: Record<Role, string> = {
  consumer: "Consumer",
  farmer: "Farmer",
  b2b: "B2B Business",
  enterprise: "Enterprise",
  government: "Government Buyer",
  admin: "Admin",
}

/** Route to the right dashboard for a given role. */
export function dashboardPath(role: Role): string {
  switch (role) {
    case "farmer": return "/dashboard/farmer"
    case "b2b": return "/dashboard/b2b"
    case "enterprise": return "/dashboard/enterprise"
    case "government": return "/dashboard/government"
    default: return "/dashboard/consumer"
  }
}

export function roleLabel(role: Role): string {
  return ROLE_LABEL[role] ?? "Member"
}

const nameFromEmail = (email: string) =>
  email
    .split("@")[0]
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase()) || "Member"

/** Mirror auth state into a cookie so edge middleware can gate dashboards. */
const setAuthCookie = (on: boolean) => {
  if (typeof document === "undefined") return
  document.cookie = on
    ? "agronet_auth=1; path=/; max-age=2592000; samesite=lax"
    : "agronet_auth=; path=/; max-age=0; samesite=lax"
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser, hydrated] = usePersistentState<AuthUser | null>("agronet:user", null)

  // Keep the auth cookie in sync with the persisted session (e.g. after reload).
  useEffect(() => {
    if (hydrated) setAuthCookie(!!user)
  }, [hydrated, user])

  const login = useCallback(
    (email: string, role: Role = "consumer", name?: string): AuthUser => {
      const u: AuthUser = {
        id: "u_" + Math.random().toString(36).slice(2, 10),
        name: name || nameFromEmail(email),
        email,
        role,
      }
      setUser(u)
      setAuthCookie(true)
      return u
    },
    [setUser]
  )

  const register = useCallback(
    (data: { name: string; email: string; role: Role; organisation?: string }): AuthUser => {
      const u: AuthUser = {
        id: "u_" + Math.random().toString(36).slice(2, 10),
        name: data.name || nameFromEmail(data.email),
        email: data.email,
        role: data.role,
        organisation: data.organisation,
      }
      setUser(u)
      setAuthCookie(true)
      return u
    },
    [setUser]
  )

  const logout = useCallback(() => {
    setUser(null)
    setAuthCookie(false)
  }, [setUser])

  const updateUser = useCallback(
    (patch: Partial<AuthUser>) => setUser((u) => (u ? { ...u, ...patch } : u)),
    [setUser]
  )

  return (
    <AuthContext.Provider
      value={{ user, hydrated, isAuthenticated: !!user, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider")
  return ctx
}
