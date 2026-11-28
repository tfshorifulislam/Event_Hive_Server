import type { Request, Response } from "express";
import { authService } from "./auth.service";

// user registration;
const userRegistration = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        };

        if (role !== undefined && !["attendee", "organizer"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Role must be attendee or organizer",
            });
        };

        const result = await authService.userRegistration({ name, email, password, role });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        });

    } catch (error: any) {
        res.status(error.code === "23505" ? 409 : 500).json({
            success: false,
            message: error.code === "23505" ? "Email already registered" : "Registration failed"
        });
    }
}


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