import { Request, Response } from "express";
import User from "../models/User";

export class HomeController {
    async showUser(req: Request, res: Response) {
        try {
            const resp = await User.findAll();
            console.log(resp);
            res.status(404).json(resp);
        } catch (error) {
            if (error instanceof Error) {
                res.status(404).json({
                    message: "user not found",
                    error
                })
            }
            res.status(404).json(error);
        }
    }
}


export const homeController = new HomeController();