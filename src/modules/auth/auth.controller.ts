import type { Request, Response } from "express";
import { auth_service } from "./auth.service";

// user registration;
const user_registration = async (req: Request, res: Response) => {
    try {
        const result = await auth_service.user_registration(req.body);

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
const user_login_into_application = async (req: Request, res: Response) => {
    try {
        const result = await auth_service.user_login_into_application(req.body);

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


export const auth_controller = {
    user_registration,
    user_login_into_application
}