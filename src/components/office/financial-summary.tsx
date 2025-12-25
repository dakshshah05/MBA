import { getFinancialStats } from "@/actions/payment-actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export async function FinancialSummary() {
  const stats = await getFinancialStats()

  return (
    <div className="grid gap-4 md:grid-cols-3">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">₹{stats.collected.toLocaleString()}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Offered/Expected</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">₹{stats.expected.toLocaleString()}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Due</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">₹{stats.due.toLocaleString()}</div>
            </CardContent>
        </Card>
    </div>
  )
}
