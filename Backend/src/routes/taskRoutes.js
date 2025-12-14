import { Router } from "express";
import { 
  getTasks,
  createTask,
  updateTask,
  deleteTask
 } from "../controllers/taskController.js";

 import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/getTasks', authMiddleware, getTasks);
router.post('/createTask', authMiddleware, createTask);
router.put('/updateTask/:id', authMiddleware, updateTask);
router.delete('/deleteTask/:id', authMiddleware, deleteTask);

export default router;