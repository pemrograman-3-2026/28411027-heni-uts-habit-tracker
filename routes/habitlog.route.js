import express from 'express'
import {createHabitLog, getAllHabitLog, getHabitLogById, updateHabitLog, deleteHabitLog } from '../controllers/habitLog.controllers.js'

const router = express.Router()

router.post('/create', createHabitLog)
router.get('/get-all', getAllHabitLog)
router.get('/get/:id', getHabitLogById) 
router.put('/update/:id', updateHabitLog)
router.delete('/delete/:id', deleteHabitLog)

export default router
