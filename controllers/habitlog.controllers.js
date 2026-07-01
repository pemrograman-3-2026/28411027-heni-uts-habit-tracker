import { prisma } from "../lib/prisma.js"

export const createHabitLog = async (req, res) => {
    const body = req.body

    await prisma.habitLog.create({
        data: {
            notes: body.notes,
            habitId: Number(body.habitId) 
        }
    })

    res.json({
        message: 'Habit log created successfully!'
    })
}

export const getAllHabitLog = async (req, res) => {
    const data = await prisma.habitLog.findMany({
        include: {
            habit: true 
        }
    })

    res.json(data)
}

export const getHabitLogById = async (req, res) => {
    const data = await prisma.habitLog.findUnique({
        where: {
            id: Number(req.params.id)
        },
        include: {
            habit: true
        }
    })

    res.json(data)
} 

export const updateHabitLog = async (req, res) => {
    const body = req.body

    await prisma.habitLog.update({
        where: {
            id: Number(req.params.id)
        },
        data: {
            notes: body.notes,
            habitId: Number(body.habitId)
        }
    })

    res.json({
        message: 'Habit log updated successfully'
    })
}

export const deleteHabitLog = async (req, res) => {
    await prisma.habitLog.delete({
        where: {
            id: Number(req.params.id)
        }
    })  

    res.json({
        message: 'Habit log berhasil dihapus'  
    })
}