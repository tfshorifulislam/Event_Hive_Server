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

// get all events
const get_all_events = async (req: Request, res: Response) => {
    try {
        const search = req.query.search as string | undefined;

        const result = await event_service.get_all_events(search);

        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Events retrieval failed"
        });
    }
};


// get single event by id;
const get_single_event = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await event_service.get_single_event(id as string);

        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Event retrieval failed"
        });
    }
};

// update event;
const update_event = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        };
        const { id } = req.params;
        const result = await event_service.update_event(id as string, req.body, req.user);

        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Event update failed"
        });
    };
};


const delete_event = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!req.user) {
            throw { statusCode: 401, message: "Unauthorized access" };
        }

        await event_service.delete_event(id as string, req.user);

        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};

export const event_controller = {
    create_event,
    get_all_events,
    get_single_event,
    update_event,
    delete_event
};