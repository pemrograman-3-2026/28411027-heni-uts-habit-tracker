import { prisma } from "../lib/prisma.js"

export const createLog = async (req, res) => {
    const { habitId, notes } = req.body

    const newLog = await prisma.habitLog.create({
        data: {
            habitId: Number(habitId),
            notes: notes,
        }
    })

    res.json({
        message: 'Log Habit Berhasil Dicatat!',
        data: newLog
    })
}

export const getLogsByHabit = async (req, res) => {
    const { habitId } = req.params

    const logs = await prisma.habitLog.findMany({
        where: { habitId: Number(habitId) }
    })

    res.json(logs)
}