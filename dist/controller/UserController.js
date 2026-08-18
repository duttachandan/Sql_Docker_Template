"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const User_1 = __importDefault(require("../models/User"));
class UserController {
    // 1. Create a new user (CREATE)
    async createUser(req, res) {
        try {
            const { name, email, role } = req.body;
            if (!name || !email) {
                res.status(400).json({
                    success: false,
                    message: 'Name and email are required fields.',
                });
                return;
            }
            const existingUser = await User_1.default.findOne({ where: { email } });
            if (existingUser) {
                res.status(400).json({
                    success: false,
                    message: 'A user with this email already exists.',
                });
                return;
            }
            const newUser = await User_1.default.create({ name, email, role });
            res.status(201).json({
                success: true,
                message: 'User created successfully',
                data: newUser,
            });
        }
        catch (error) {
            console.error('Error creating user:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to create user',
                error: error instanceof Error ? error.message : error,
            });
        }
    }
    // 2. Read all users or single user by ID (READ)
    async getAllUsers(req, res) {
        try {
            const users = await User_1.default.findAll();
            res.status(200).json({
                success: true,
                count: users.length,
                data: users,
            });
        }
        catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch users',
                error: error instanceof Error ? error.message : error,
            });
        }
    }
    async getUserById(req, res) {
        try {
            const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
            const userId = parseInt(idParam, 10);
            if (isNaN(userId)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid User ID provided',
                });
                return;
            }
            const user = await User_1.default.findByPk(userId);
            if (!user) {
                res.status(404).json({
                    success: false,
                    message: `User with ID ${userId} not found`,
                });
                return;
            }
            res.status(200).json({
                success: true,
                data: user,
            });
        }
        catch (error) {
            console.error('Error fetching user:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch user',
                error: error instanceof Error ? error.message : error,
            });
        }
    }
    // 3. Update user by ID (UPDATE)
    async updateUser(req, res) {
        try {
            const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
            const userId = parseInt(idParam, 10);
            const { name, email, role } = req.body;
            if (isNaN(userId)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid User ID provided',
                });
                return;
            }
            const user = await User_1.default.findByPk(userId);
            if (!user) {
                res.status(404).json({
                    success: false,
                    message: `User with ID ${userId} not found`,
                });
                return;
            }
            await user.update({
                name: name !== undefined ? name : user.name,
                email: email !== undefined ? email : user.email,
                role: role !== undefined ? role : user.role,
            });
            res.status(200).json({
                success: true,
                message: 'User updated successfully',
                data: user,
            });
        }
        catch (error) {
            console.error('Error updating user:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to update user',
                error: error instanceof Error ? error.message : error,
            });
        }
    }
    // 4. Delete user by ID (DELETE)
    async deleteUser(req, res) {
        try {
            const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
            const userId = parseInt(idParam, 10);
            if (isNaN(userId)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid User ID provided',
                });
                return;
            }
            const user = await User_1.default.findByPk(userId);
            if (!user) {
                res.status(404).json({
                    success: false,
                    message: `User with ID ${userId} not found`,
                });
                return;
            }
            await user.destroy();
            res.status(200).json({
                success: true,
                message: `User with ID ${userId} deleted successfully`,
            });
        }
        catch (error) {
            console.error('Error deleting user:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to delete user',
                error: error instanceof Error ? error.message : error,
            });
        }
    }
}
exports.UserController = UserController;
exports.userController = new UserController();
