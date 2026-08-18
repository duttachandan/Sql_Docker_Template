import { Request, Response } from "express";

export class HomeController {
    async showUser(req: Request, res: Response) {
        try {
            
        } catch (error) {
            if (error instanceof Error) {
                console.log(error.message);
                res.status(404).json({
                    message: "user not found",
                    error
                })
            }
            res.status(404).json(error);
        }
    }
}
