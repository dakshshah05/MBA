import { getLeads, updateLeadStatus } from "@/actions/lead-actions"
import { convertLeadToStudent } from "@/actions/student-actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

type LeadItem = Awaited<ReturnType<typeof getLeads>>[number]

export async function LeadManager() {
  const leads = await getLeads() // Office sees all

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Lead Management</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Consultant</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead: LeadItem) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.branch}</TableCell>
                {/* @ts-ignore - relation loaded in action */}
                <TableCell>{lead.consultant?.name || 'Unknown'}</TableCell>
                 <TableCell>
                  <Badge variant={lead.status === 'NEW' ? 'secondary' : lead.status === 'ADMITTED' ? 'default' : 'outline'}>
                      {lead.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right flex justify-end gap-2">
                    {lead.status === 'NEW' && (
                        <>
                             <form action={async () => {
                                "use server"
                                await convertLeadToStudent(lead.id, lead.email)
                            }}>
                                <Button size="sm">Admit</Button>
                            </form>
                             <form action={async () => {
                                "use server"
                                await updateLeadStatus(lead.id, 'REJECTED')
                            }}>
                                <Button size="sm" variant="destructive">Reject</Button>
                            </form>
                        </>
                    )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
