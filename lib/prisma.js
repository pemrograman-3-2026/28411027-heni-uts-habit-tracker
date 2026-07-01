import "dotenv/config"
import { PrismaMariaDb } from'@prisma/adapter-mariadb'
import { PrismaClient } from "@prisma/client"

const adapter = new PrismaMariaDb({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_habit_tracker'
})

export const prisma = new PrismaClient({ adapter })
