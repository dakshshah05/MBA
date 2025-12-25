"use client"
import { createLead } from "@/actions/lead-actions"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function RegisterLeadDialog() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  async function onSubmit(formData: FormData) {
      const data = {
          name: formData.get("name") as string,
          email: formData.get("email") as string,
          phone: formData.get("phone") as string,
          branch: formData.get("branch") as string,
          feesOffered: Number(formData.get("feesOffered")),
      }

      const res = await createLead(data)
      if (res.success) {
          setOpen(false)
          router.refresh()
      } else {
          alert(res.error)
      }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Register New Lead</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Register Lead</DialogTitle>
          <DialogDescription>
            Enter the student details to register a new lead.
          </DialogDescription>
        </DialogHeader>
        <form action={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" name="name" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input id="email" name="email" type="email" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">Phone</Label>
              <Input id="phone" name="phone" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="branch" className="text-right">Branch</Label>
              <Select name="branch" required>
                  <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select branch" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="MBA-FINANCE">MBA Finance</SelectItem>
                      <SelectItem value="MBA-MARKETING">MBA Marketing</SelectItem>
                      <SelectItem value="MBA-HR">MBA HR</SelectItem>
                  </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feesOffered" className="text-right">Fees Offered</Label>
              <Input id="feesOffered" name="feesOffered" type="number" className="col-span-3" required />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Register</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
