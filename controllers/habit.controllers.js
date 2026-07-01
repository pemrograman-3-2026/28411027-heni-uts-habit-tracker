import { prisma } from "../lib/prisma.js"


 export const createHabit = async (req, res) => {
   const body = req.body

    await prisma.habit.create({
        data: {
            title: body.title,
            description: body.description,
            userId: Number(body.userId)
        }
    })

    res.json({
        message: 'Habit created successfully!'
    })
}

export const updateHabit = async (req, res) => {
    const body = req.body

    const data = {
        title: body.title,
        description: body.description,
        userId: Number(body.userId) 
    }

        await prisma.habit.update({
        where: {
            id: Number(req.params.id)
        },
        data
    })

    res.json({
        message: 'Habit updated successfully' 
    })
}

export const getAllHabit = async (req, res) => {
    const data = await prisma.habit.findMany({
        include: {
            user: true
        }
    }) 
    res.json(data)
} 


export const deleteHabit = async (req, res) => {
    const idHabit = req.params.id

    await prisma.habit.delete({
        where: {
            id: Number(idHabit)
        }
    })  

    res.json({
        message: 'Habit berhasil dihapus'  
    })
}


