"use client"
import { Toaster as SonnerToaster, toast } from "sonner"

/**
 * Re-export of Sonner's Toaster, themed for AgroNet UK.
 * The global Toaster is mounted in providers.tsx; this export
 * is available for any local usage and to surface the `toast` API.
 */
export function Toaster() {
  return (
    <SonnerToaster
      richColors
      position="top-right"
      toastOptions={{
        style: {
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          borderRadius: "12px",
        },
      }}
    />
  )
}

export { toast }
