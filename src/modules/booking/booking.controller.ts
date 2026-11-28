import type { Request, Response } from "express";
import { booking_service } from "./booking.service";

const create_booking = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            throw { statusCode: 401, message: "Unauthorized access" };
        }

        const result = await booking_service.create_booking(req.body, req.user);

        res.status(201).json({
            success: true,
            message: "Tickets booked successfully",
            data: result
        });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};

export const booking_controller = {
    create_booking,
}