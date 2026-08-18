"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const UserController_1 = require("../controller/UserController");
const router = express_1.default.Router();
// 1. Create a user (POST /api/users)
router.post('/', (req, res) => UserController_1.userController.createUser(req, res));
// 2. Read all users (GET /api/users)
router.get('/', (req, res) => UserController_1.userController.getAllUsers(req, res));
// Read single user by ID (GET /api/users/:id)
router.get('/:id', (req, res) => UserController_1.userController.getUserById(req, res));
// 3. Update user (PUT /api/users/:id)
router.put('/:id', (req, res) => UserController_1.userController.updateUser(req, res));
// 4. Delete user (DELETE /api/users/:id)
router.delete('/:id', (req, res) => UserController_1.userController.deleteUser(req, res));
exports.default = router;
