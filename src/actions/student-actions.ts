"use server"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getStudentProfile() {
    const session = await auth()
    if (!session?.user) return null

    // If student, find their profile
    if (session.user.role === "STUDENT") {
        return await db.student.findUnique({
             where: { userId: session.user.id as string },
             include: { payments: true, user: true }
        })
    }
    return null
}

export async function convertLeadToStudent(leadId: string, studentEmail: string) {
    const session = await auth()
    if (session?.user?.role !== "OFFICE_STAFF" && session?.user?.role !== "ADMIN") return { error: "Unauthorized" }

    // 1. Get Lead
    const lead = await db.lead.findUnique({ where: { id: leadId } })
    if (!lead) return { error: "Lead not found" }

    // 2. Check if user exists (Student User) - if not create?? 
    // For MVP, we might need to create a User account for the student now.
    // Or link to existing. Let's create a new User for them.
    
    // Check if email taken
    const existingUser = await db.user.findUnique({ where: { email: studentEmail } })
    if (existingUser) return { error: "User with this email already exists" }

    // Transaction?
    try {
        // Create User
        // Default password "welcome123"
        const newUser = await db.user.create({
            data: {
                name: lead.name,
                email: studentEmail,
                password: "$2a$10$YourHashHere", // TODO: Hash real password
                role: "STUDENT"
            }
        })

        // Create Student Profile
        const newStudent = await db.student.create({
            data: {
                userId: newUser.id,
                consultantId: lead.consultantId,
                branch: lead.branch,
                admissionStatus: "ADMITTED",
                collegeFees: 0, // Set defaults or input
                consultFees: 0
            }
        })

        // Update Lead
        await db.lead.update({
            where: { id: leadId },
            data: { 
                status: "ADMITTED",
                studentId: newStudent.id
            }
        })
        
        // Update Seats (Admit)
        await db.seat.update({
            where: { branch: lead.branch },
            data: { admittedSeats: { increment: 1 } }
        })

        revalidatePath("/office_staff")
        return { success: "Student Admitted" }

    } catch (e) {
        console.error(e)
        return { error: "Admission failed" }
    }
}
