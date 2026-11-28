import type { Request, Response } from "express";
declare const create_booking: (req: Request, res: Response) => Promise<void>;
declare const get_user_bookings: (req: Request, res: Response) => Promise<void>;
declare const cancel_booking: (req: Request, res: Response) => Promise<void>;
export declare const booking_controller: {
    create_booking: typeof create_booking;
    get_user_bookings: typeof get_user_bookings;
    cancel_booking: typeof cancel_booking;
};
export {};
//# sourceMappingURL=booking.controller.d.ts.map