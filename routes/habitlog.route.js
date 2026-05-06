import express from 'express'
import { createLog, getLogsByHabit } from '../controllers/habitLog.controllers.js'

const router = express.Router()

router.post('/create', createLog)
router.get('/:habitId', getLogsByHabit)

export default router