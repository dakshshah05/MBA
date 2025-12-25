"use server"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getSeatStats() {
    const seats = await db.seat.findMany()
    return seats
}

export async function initializeSeats(branches: { branch: string, total: number }[]) {
    // Helper to seed seats if empty
    for (const b of branches) {
        const exists = await db.seat.findUnique({ where: { branch: b.branch } })
        if (!exists) {
            await db.seat.create({
                data: {
                    branch: b.branch,
                    totalSeats: b.total,
                    admittedSeats: 0,
                    blockedSeats: 0
                }
            })
        }
    }
}

export async function updateSeatCount(branch: string, type: 'block' | 'admit' | 'release') {
    const session = await auth()
    if (session?.user?.role !== "OFFICE_STAFF" && session?.user?.role !== "ADMIN") return { error: "Unauthorized" }

    const seat = await db.seat.findUnique({ where: { branch } })
    if (!seat) return { error: "Branch not found" }

    let updateData = {}
    if (type === 'block') {
        if (seat.blockedSeats + seat.admittedSeats >= seat.totalSeats) return { error: "No seats available" }
        updateData = { blockedSeats: { increment: 1 } }
    } else if (type === 'admit') {
        // Assume converting blocked to admitted, or fresh admit? 
        // For MVP, simplified: Admit increments admitted, if blocked was used, decrement blocked.
        // Let's assume direct admit for now or conversion.
        // If we treat it as atomic:
        updateData = { admittedSeats: { increment: 1 } }
    } else if (type === 'release') {
        updateData = { blockedSeats: { decrement: 1 } } // Release a block
    }

    await db.seat.update({
        where: { branch },
        data: updateData
    })
    revalidatePath("/office_staff")
    return { success: "Seat updated" }
}
