"use client"
import { useEffect } from "react"

// Soft green tile with a leaf, used when any <img> on the page fails to load.
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#E8EFE9"/><g transform="translate(176 126)" fill="none" stroke="#4A7C59" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".7"><path d="M22 40c0-14 8-26 26-34-2 18-10 30-26 34Z"/><path d="M4 46c6-8 12-12 18-14"/></g></svg>`
  )

/**
 * Global safety net: swaps broken images (blocked CDN, missing upload) for a
 * branded placeholder so alt text never spills over cards. Alt text is kept
 * for screen readers.
 */
export function ImageFallback() {
  useEffect(() => {
    const swap = (img: HTMLImageElement) => {
      if (img.dataset.fallback) return
      img.dataset.fallback = "1"
      img.srcset = ""
      img.src = PLACEHOLDER
    }
    const onError = (e: Event) => {
      if (e.target instanceof HTMLImageElement) swap(e.target)
    }
    document.addEventListener("error", onError, true)
    // Images that failed before hydration never reach the listener.
    document.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) swap(img)
    })
    return () => document.removeEventListener("error", onError, true)
  }, [])
  return null
}
