"use client"
import { useEffect, useState } from "react"

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  const d = Math.floor(ms / 86400000)
  const h = Math.floor((ms % 86400000) / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  return { d, h, m, s, done: ms === 0 }
}

export function useCountdown(endsAt: string) {
  const target = new Date(endsAt).getTime()
  const [state, setState] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setState(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return state
}

export function Countdown({
  endsAt,
  className = "",
  compact = false,
}: {
  endsAt: string
  className?: string
  compact?: boolean
}) {
  const { d, h, m, s, done } = useCountdown(endsAt)
  if (done) return <span className={className}>Ended</span>

  const pad = (n: number) => String(n).padStart(2, "0")
  if (compact) {
    return (
      <span className={className}>
        {d > 0 ? `${d}d ` : ""}
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    )
  }

  const units = [
    { label: "days", val: d },
    { label: "hrs", val: h },
    { label: "min", val: m },
    { label: "sec", val: s },
  ]
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {units.map((u) => (
        <div key={u.label} className="flex min-w-[44px] flex-col items-center rounded-lg bg-[#1A3C2B] px-2 py-1.5 text-white">
          <span className="font-mono text-base font-bold leading-none">{pad(u.val)}</span>
          <span className="mt-0.5 text-[10px] uppercase tracking-wide text-white/60">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
