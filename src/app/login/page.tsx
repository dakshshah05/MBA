"use client"
import { authenticate } from "@/actions/auth-actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormStatus } from "react-dom"
import { useState } from "react"
import { useRouter } from "next/navigation"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button className="w-full" type="submit" disabled={pending}>
      {pending ? "Logging in..." : "Login"}
    </Button>
  )
}

export default function LoginPage() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>MBA Admission Portal</CardTitle>
          <CardDescription>Login to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={async (formData) => {
              const res = await authenticate(undefined, formData)
              if (res) {
                  setErrorMessage(res)
              } else {
                  // If no error string returned, it might have succeeded (or redirect happened in server action)
                  // But since we use preventDefault behavior in some setups, let's force a check.
                  // Actually, our authenticate action returns string | undefined.
                  // If undefined, it means success (or NextAuth redirected).
                  // Let's rely on server action redirect.
              }
          }}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" placeholder="name@example.com" type="email" required />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>
              {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
              <SubmitButton />
            </div>
          </form>
          <div className="mt-4 text-xs text-gray-500">
            <p>Demo Credentials:</p>
            <p>admin@mba.com (password123)</p>
            <p>consultant@mba.com (password123)</p>
            <p>office@mba.com (password123)</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
