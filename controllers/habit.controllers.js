import { prisma } from "../lib/prisma.js"

export const create = async (req, res) => {
    const body = req.body

    await prisma.habit.create({
        data: {
            title: body.title,
            description: body.description,
            userId: Number(body.userId) 
        }
    })

    res.json({
        message: 'Habit Berhasil Dibuat!'
    })
}

export const getAllHabits = async (req, res) => {
    const habits = await prisma.habit.findMany({
        include: { user: true }
    });
    res.json(habits);
};

export const updateHabit = async (req, res) => {
    const { id } = req.params; 
    const { title, description, isCompleted } = req.body;

    const updated = await prisma.habit.update({
        where: { id: Number(id) },
        data: { title, description, isCompleted }
    });

    res.json({ message: "Habit berhasil diperbarui", data: updated });
};

export const deleteHabit = async (req, res) => {
    const { id } = req.params;

    await prisma.habit.delete({
        where: { id: Number(id) }
    });

    res.json({ message: "Habit berhasil dihapus" });
};