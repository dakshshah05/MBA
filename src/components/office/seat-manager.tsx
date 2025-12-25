import { getSeatStats, updateSeatCount, initializeSeats } from "@/actions/seat-actions"
import { Seat } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { revalidatePath } from "next/cache"

export async function SeatManager() {
  const seats = await getSeatStats()
  
  // Auto-init if empty
  if (seats.length === 0) {
      await initializeSeats([
          { branch: "MBA-FINANCE", total: 60 },
          { branch: "MBA-MARKETING", total: 60 },
          { branch: "MBA-HR", total: 60 },
      ])
      revalidatePath("/office_staff")
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
        {seats.map((seat: Seat) => (
            <Card key={seat.id}>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg font-medium">{seat.branch}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span>Admitted: {seat.admittedSeats}</span>
                            <span>Blocked: {seat.blockedSeats}</span>
                            <span>Total: {seat.totalSeats}</span>
                        </div>
                        <Progress value={((seat.admittedSeats + seat.blockedSeats) / seat.totalSeats) * 100} />
                        <div className="flex gap-2">
                            <form action={async () => {
                                "use server"
                                await updateSeatCount(seat.branch!, 'block')
                            }}>
                                <Button size="sm" variant="outline">Block Seat</Button>
                            </form>
                            <form action={async () => {
                                "use server"
                                await updateSeatCount(seat.branch!, 'release')
                            }}>
                                <Button size="sm" variant="destructive">Release Block</Button>
                            </form>
                        </div>
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
  )
}
