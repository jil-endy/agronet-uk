"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string
  alt?: string
  fallback?: string
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, src, alt = "", fallback, ...props }, ref) => {
    const [errored, setErrored] = React.useState(false)
    const initials =
      fallback ??
      alt
        .split(" ")
        .map((w) => w[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase()

    return (
      <span
        ref={ref}
        className={cn(
          "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#1A3C2B]/10 items-center justify-center",
          className
        )}
        {...props}
      >
        {src && !errored ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={() => setErrored(true)}
          />
        ) : (
          <span className="text-sm font-semibold text-[#1A3C2B]">{initials || "?"}</span>
        )}
      </span>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
