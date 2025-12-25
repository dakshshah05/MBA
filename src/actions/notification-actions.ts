"use server"

// For MVP, simplistic "Broadcast" stored in memory or a simple model if we added one. 
// Since no Notification model exists in Schema yet, I'll add a simple client-side toast trigger or mock return.

export async function sendNotification(role: string, message: string) {
    // In a real app, write to DB.
    console.log(`Sending notification to ${role}: ${message}`)
    return { success: true }
}
