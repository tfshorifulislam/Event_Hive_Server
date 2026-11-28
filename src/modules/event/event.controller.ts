import type { Request, Response } from "express";
import { event_service } from "./event.service";

const create_event = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }

        const result = await event_service.create_event(req.body, req.user);

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Event creation failed"
        });
    }
};

export const event_controller = {
    create_event
};