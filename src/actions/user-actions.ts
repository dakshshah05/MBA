"use server"
import { db } from "@/lib/db"
import { Role } from "@/types/role"
import bcrypt from "bcryptjs"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { auth } from "@/auth"
import { User } from "@prisma/client"

const CreateUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.nativeEnum(Role),
})

export async function createUser(data: z.infer<typeof CreateUserSchema>) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
      return { error: "Unauthorized" }
  }

  const validated = CreateUserSchema.safeParse(data)
  if (!validated.success) return { error: "Invalid data" }

  const { name, email, password, role } = validated.data
  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })
    revalidatePath("/admin/users")
    return { success: "User created" }
  } catch (e) {
    return { error: "Failed to create user. Email might be taken." }
  }
}

export async function getUsers(): Promise<{
    id: string;
    name: string | null;
    email: string;
    role: string;
    createdAt: Date;
}[]> {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") return []
    return await db.user.findMany({ 
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, email: true, role: true, createdAt: true }
    })
}

export async function deleteUser(id: string) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") return { error: "Unauthorized" }
    
    try {
        await db.user.delete({ where: { id } })
        revalidatePath("/admin/users")
        return { success: "User deleted" }
    } catch (e) {
        return { error: "Failed to delete user" }
    }
}
