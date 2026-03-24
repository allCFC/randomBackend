

import express from 'express';
import { authenticateToken } from '../middleware/authMiddleware';
// import { checkTaskOwner } from '../middleware/taskMiddleware';
import {requireAdmin} from '../middleware/roleMiddleware';

import { createTask, getTask, getTaskById, updateTaskById, deleteTaskById, shareTask, getSharedTask} from '../controllers/taskController';

const router = express.Router();

// Vse task rute zahtevajo prijavo
router.use(authenticateToken);


router.post('/', createTask)
router.post('/:id/shareTask', requireAdmin, shareTask)
router.get('/sharedTask', getSharedTask)
router.get('/', getTask)
router.get('/:id', getTaskById)
router.put('/:id', updateTaskById)
router.delete('/:id', deleteTaskById)

export default router;