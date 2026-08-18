"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeController = void 0;
class HomeController {
    async showUser(req, res) {
        try {
        }
        catch (error) {
            if (error instanceof Error) {
                console.log(error.message);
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
