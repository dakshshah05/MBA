import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RegisterLeadDialog } from "@/components/consultant/register-lead-dialog"
import { LeadsList } from "@/components/consultant/leads-list"

export default function ConsultantDashboard() {
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">Consultant Dashboard</h2>
            <RegisterLeadDialog />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">My Leads</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">--</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Earnings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">₹0</div>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-4">
            <LeadsList />
        </div>
    </div>
  )
}
