import type { Request, Response } from "express";
import { authService } from "./auth.service";

// user registration;
const userRegistration = async (req: Request, res: Response) => {
    try {
        const result = await authService.userRegistration(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Registration failed"
        });
    }
};


// user login ;
const userLoginIntoApplication = async (req: Request, res: Response) => {
    try {
        const result = await authService.userLoginIntoApplication(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Login failed"
        });
    };
};


export const authController = {
    userRegistration,
    userLoginIntoApplication
}