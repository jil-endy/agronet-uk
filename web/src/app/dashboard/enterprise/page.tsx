"use client"
import { Building2 } from "lucide-react"
import { BulkDashboard } from "@/components/shared/bulk-dashboard"

export default function EnterpriseDashboard() {
  return (
    <BulkDashboard
      title="Enterprise"
      subtitle="Large-scale sourcing & traceability"
      icon={Building2}
      stats={[
        { label: "Spend this quarter", value: "£284k" },
        { label: "Active contracts", value: "23" },
        { label: "Suppliers", value: "61" },
        { label: "On-time delivery", value: "99.2%" },
      ]}
    />
  )
}
