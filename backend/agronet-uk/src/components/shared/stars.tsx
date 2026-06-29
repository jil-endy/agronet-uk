import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

export function Stars({
  rating,
  size = 14,
  className,
  showValue = false,
}: {
  rating: number
  size?: number
  className?: string
  showValue?: boolean
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i <= Math.round(rating)
              ? "fill-[#C8832A] text-[#C8832A]"
              : "fill-transparent text-[#D6CFC4]"
          }
        />
      ))}
      {showValue && <span className="ml-1 text-xs font-medium text-[#6B7280]">{rating.toFixed(1)}</span>}
    </span>
  )
}
