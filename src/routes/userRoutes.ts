import express from 'express';
import { userController } from '../controller/UserController';

const router = express.Router();

// 1. Create a user (POST /api/users)
router.post('/', (req, res) => userController.createUser(req, res));

// 2. Read all users (GET /api/users)
router.get('/', (req, res) => userController.getAllUsers(req, res));

// Read single user by ID (GET /api/users/:id)
router.get('/:id', (req, res) => userController.getUserById(req, res));

// 3. Update user (PUT /api/users/:id)
router.put('/:id', (req, res) => userController.updateUser(req, res));

// 4. Delete user (DELETE /api/users/:id)
router.delete('/:id', (req, res) => userController.deleteUser(req, res));

export default router;
