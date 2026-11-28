import { booking_service } from "./booking.service";
const create_booking = async (req, res) => {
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
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};
const get_user_bookings = async (req, res) => {
    try {
        if (!req.user) {
            throw { statusCode: 401, message: "Unauthorized access" };
        }
        const result = await booking_service.get_user_bookings(req.user);
        res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: result
        });
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};
const cancel_booking = async (req, res) => {
    try {
        if (!req.user) {
            throw { statusCode: 401, message: "Unauthorized access" };
        }
        const { id } = req.params;
        const result = await booking_service.cancel_booking(id, req.user);
        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: result
        });
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
};
export const booking_controller = {
    create_booking,
    get_user_bookings,
    cancel_booking
};
//# sourceMappingURL=booking.controller.js.map