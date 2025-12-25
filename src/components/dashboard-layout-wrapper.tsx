import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { logout } from "@/actions/auth-actions"

export default async function DashboardLayout({
  children,
  role,
}: {
  children: React.ReactNode
  role: string
}) {
  const session = await auth()
  
  // Basic RBAC check
  if (session?.user?.role !== role) {
      // Redirect to correct dashboard if logged in but wrong role
      if (session?.user?.role) {
          redirect(`/${session.user.role.toLowerCase()}`)
      }
      redirect("/login")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <h1 className="text-xl font-bold capitalize">{role.replace('_', ' ')} Dashboard</h1>
        <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{session.user.email}</span>
            <form action={logout}>
                <Button variant="outline" size="sm">Logout</Button>
            </form>
        </div>
      </header>
      <main className="flex-1 p-6 bg-slate-50">
        {children}
      </main>
    </div>
  )
}
