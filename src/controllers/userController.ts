import { Request, Response } from "express";
import { userService } from "../services/userService.js";

export const userController = {
    async getAllUsers(req: Request, res: Response) {
        const users = await userService.getAllUsers();

        res.json({
            status: 200,
            success: true,
            data: users
        })
    }
}