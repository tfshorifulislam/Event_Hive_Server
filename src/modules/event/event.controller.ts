import type { Request, Response } from "express";
import { event_service } from "./event.service";


const create_event = async (req: Request, res: Response) => {
    try {
        const result = await event_service.create_event(req.body);
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });
    } catch (error) {

    }
};

export const event_controller = {
    create_event,
}  