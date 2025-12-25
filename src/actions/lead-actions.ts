"use server"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { LeadStatus } from "@prisma/client"

const CreateLeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  branch: z.string().min(2),
  feesOffered: z.coerce.number().min(0),
})

export async function createLead(data: z.infer<typeof CreateLeadSchema>) {
  const session = await auth()
  if (!session?.user || (session.user.role !== "CONSULTANT" && session.user.role !== "ADMIN" && session.user.role !== "OFFICE_STAFF")) {
    return { error: "Unauthorized" }
  }

  const validated = CreateLeadSchema.safeParse(data)
  if (!validated.success) return { error: "Invalid data" }

  const { name, email, phone, branch, feesOffered } = validated.data

  try {
    await db.lead.create({
      data: {
        name,
        email,
        phone,
        branch,
        feesOffered,
        consultantId: session.user.id as string,
        status: "NEW"
      },
    })
    revalidatePath("/consultant")
    return { success: "Lead registered successfully" }
  } catch (error) {
    console.error("Create Lead Error:", error)
    return { error: "Failed to create lead" }
  }
}

export async function getLeads() {
    const session = await auth()
    if (!session?.user) return []

    // Consultants see only their leads
    if (session.user.role === "CONSULTANT") {
        return await db.lead.findMany({
            where: { consultantId: session.user.id as string },
            orderBy: { createdAt: 'desc' }
        })
    }
    
    // Admin/Office see all
    if (session.user.role === "ADMIN" || session.user.role === "OFFICE_STAFF") {
        return await db.lead.findMany({
            include: { consultant: { select: { name: true } } },
            orderBy: { createdAt: 'desc' }
        })
    }

    return []
}

export async function updateLeadStatus(leadId: string, status: LeadStatus, studentId: string | null = null) {
     const session = await auth()
     if (session?.user?.role !== "ADMIN" && session?.user?.role !== "OFFICE_STAFF") {
         return { error: "Unauthorized" }
     }

     try {
         await db.lead.update({
             where: { id: leadId },
             data: { 
                 status,
                 studentId: studentId // Link if admitted/converted
             }
         })
         revalidatePath("/office_staff")
         return { success: "Status updated" }
     } catch (e) {
         return { error: "Update failed" }
     }
}
