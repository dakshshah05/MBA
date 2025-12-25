"use server"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const RecordPaymentSchema = z.object({
  studentId: z.string(),
  amount: z.coerce.number().min(1),
  paymentType: z.enum(["FULL", "PARTIAL"]),
})

export async function recordPayment(data: z.infer<typeof RecordPaymentSchema>) {
    const session = await auth()
    if (session?.user?.role !== "OFFICE_STAFF" && session?.user?.role !== "ADMIN") return { error: "Unauthorized" }
  
    const validated = RecordPaymentSchema.safeParse(data)
    if (!validated.success) return { error: "Invalid data" }
  
    const { studentId, amount, paymentType } = validated.data
  
    try {
      await db.payment.create({
          data: {
              studentId,
              amount,
              paymentType,
              receiptUrl: "pending_generation" // placeholder
          }
      })
      
      // Update student fees paid? (Schema doesn't have 'paid' field, we calculate it)
      // We might want to store totals on Student for performance, but summation is fine for MVP.
      
      revalidatePath("/office_staff")
      revalidatePath("/student") 
      return { success: "Payment recorded" }
    } catch (e) {
      return { error: "Payment failed" }
    }
}

export async function getFinancialStats() {
    const session = await auth()
    // Office/Admin only
    
    // Total Fees Collected
    const payments = await db.payment.findMany()
    const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0)
    
    // Total Expected (Sum of feesOffered from admitted students)
    const admittedStudents = await db.student.findMany({ select: { id: true } }) 
    // We store 'feesOffered' on Lead. We need to join.
    // Actually, Student model has 'collegeFees'.
    const totalExpected = (await db.student.aggregate({ _sum: { collegeFees: true } }))._sum.collegeFees || 0
    
    return {
        collected: totalCollected,
        expected: totalExpected,
        due: totalExpected - totalCollected
    }
}

export async function getStudentPayments(studentId?: string) {
    const session = await auth()
    
    let targetId = studentId
    if (session?.user?.role === "STUDENT") {
        const student = await db.student.findUnique({ where: { userId: session.user.id as string } })
        if (!student) return []
        targetId = student.id
    }
    
    if (!targetId) return []

    return await db.payment.findMany({
        where: { studentId: targetId },
        orderBy: { paymentDate: 'desc' }
    })
}
