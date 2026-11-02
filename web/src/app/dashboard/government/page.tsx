"use client"
import { Landmark } from "lucide-react"
import { BulkDashboard } from "@/components/shared/bulk-dashboard"

export default function GovernmentDashboard() {
  return (
    <BulkDashboard
      title="Government Buyer"
      subtitle="Public sector procurement"
      icon={Landmark}
      stats={[
        { label: "Budget allocated", value: "£1.2M" },
        { label: "Active tenders", value: "14" },
        { label: "British-sourced", value: "100%" },
        { label: "Carbon reduction", value: "32%" },
      ]}
    />
  )
}
