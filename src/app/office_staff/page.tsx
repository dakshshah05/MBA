import { SeatManager } from "@/components/office/seat-manager"
import { LeadManager } from "@/components/office/lead-manager"
import { FinancialSummary } from "@/components/office/financial-summary"

export default function OfficeDashboard() {
  return (
    <div>
        <h2 className="text-3xl font-bold tracking-tight">Office Overview</h2>
        <p className="text-muted-foreground mt-2">Manage seats, admissions, and fees.</p>
        
        <div className="mt-8 space-y-6">
            <FinancialSummary />
            <SeatManager />
            <LeadManager />
        </div>
    </div>
  )
}
