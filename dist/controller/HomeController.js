"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeController = exports.HomeController = void 0;
const User_1 = __importDefault(require("../models/User"));
class HomeController {
    async showUser(req, res) {
        try {
            const resp = await User_1.default.findAll();
            console.log(resp);
            res.status(404).json(resp);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(404).json({
                    message: "user not found",
                    error
                });
            }
            res.status(404).json(error);
        }
    }
}
exports.HomeController = HomeController;
exports.homeController = new HomeController();
