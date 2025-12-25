import { PrismaClient, Prisma } from "@prisma/client"
import bcrypt from "bcryptjs"
import "dotenv/config"

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash("password123", 10)

  const users: Prisma.UserCreateInput[] = [
    { email: "admin@mba.com", name: "Admin User", role: "ADMIN" },
    { email: "office@mba.com", name: "Office Staff", role: "OFFICE_STAFF" },
    { email: "consultant@mba.com", name: "Consultant User", role: "CONSULTANT" },
    { email: "student@mba.com", name: "Student User", role: "STUDENT" },
  ]

  for (const user of users) {
    const exists = await prisma.user.findUnique({ where: { email: user.email } })
    if (!exists) {
      await prisma.user.create({
        data: {
          email: user.email,
          name: user.name,
          role: user.role,
          password,
        },
      })
      console.log(`Created ${user.role}: ${user.email}`)
    } else {
        // Update password just in case
        await prisma.user.update({
            where: { email: user.email },
            data: { password }
        })
        console.log(`Updated ${user.role}: ${user.email}`)
    }
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
