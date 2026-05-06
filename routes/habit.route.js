import express, { Router } from 'express'
import { create, getAllHabits, updateHabit, deleteHabit } from '../controllers/habit.controllers.js'

const router = Router()
router.post('/create', create)
router.get('/all', getAllHabits)
router.put('/:id', updateHabit)
router.delete('/:id', deleteHabit)

export default router
