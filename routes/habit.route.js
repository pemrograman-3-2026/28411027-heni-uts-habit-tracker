import express, { Router } from 'express'
import { createHabit, getAllHabit, updateHabit, deleteHabit} from '../controllers/habit.controllers.js'

const router = Router()
router.post('/create', createHabit)
router.get('/get-all', getAllHabit)
router.put('/update/:id', updateHabit)
router.delete('/delete/:id', deleteHabit)

export default router
