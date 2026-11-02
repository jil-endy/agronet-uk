"use client"
import { useState } from "react"
import { Leaf } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * <img> that degrades to a calm branded placeholder when the image fails to
 * load (offline, blocked CDN, missing upload) instead of showing broken-image
 * chrome and alt text spilling over the layout.
 */
export function SafeImage({
  src,
  alt,
  className,
  placeholderLabel,
}: {
  src?: string | null
  alt: string
  className?: string
  /** Optional caption on the placeholder, e.g. the product name. */
  placeholderLabel?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-[#E8EFE9] text-[#4A7C59] dark:bg-[#1F3529] dark:text-[#7FC0A0]",
          className
        )}
      >
        <Leaf className="h-8 w-8 opacity-60" aria-hidden="true" />
        {placeholderLabel && <span className="px-4 text-center text-sm font-medium opacity-80">{placeholderLabel}</span>}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />
  )
}
