"use client"
import { Briefcase } from "lucide-react"
import { BulkDashboard } from "@/components/shared/bulk-dashboard"

export default function B2bDashboard() {
  return (
    <BulkDashboard
      title="B2B Business"
      subtitle="Restaurant & retail procurement"
      icon={Briefcase}
      stats={[
        { label: "Spend this month", value: "£12,480" },
        { label: "Active orders", value: "9" },
        { label: "SKUs sourced", value: "42" },
        { label: "Saved vs retail", value: "18%" },
      ]}
    />
  )
}
