import express from 'express';
import { createTodo, deleteTodo, getTodoById, getTodos, toggleTodo, updateTodo } from '../controllers/todo.controller.js';

const router = express.Router();

router.get("/", getTodos)
router.post('/add', createTodo)
router.get('/:id', getTodoById)
router.put('/:id', updateTodo)
router.patch('/:id/toggle', toggleTodo)
router.delete('/:id/delete', deleteTodo)

export default router