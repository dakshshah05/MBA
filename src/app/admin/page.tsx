import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getUsers } from "@/actions/user-actions"

export default async function AdminDashboard() {
  const users = await getUsers()
  
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
          </CardContent>
        </Card>
        {/* Placeholders for other stats */}
      </div>

      <Card>
          <CardHeader>
              <CardTitle>System Users</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="rounded-md border">
                  <table className="w-full caption-bottom text-sm">
                      <thead className="[&_tr]:border-b">
                          <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
                              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Role</th>
                          </tr>
                      </thead>
                      <tbody className="[&_tr:last-child]:border-0">
                          {users.map((user) => (
                              <tr key={user.id} className="border-b transition-colors hover:bg-muted/50">
                                  <td className="p-4 align-middle">{user.name}</td>
                                  <td className="p-4 align-middle">{user.email}</td>
                                  <td className="p-4 align-middle">{user.role}</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </CardContent>
      </Card>
    </div>
  )
}
