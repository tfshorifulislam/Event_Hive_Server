import type { JwtPayload } from "jsonwebtoken";
import type { ICreateBooking } from "./booking.interface";
declare const create_booking: (payload: ICreateBooking, user: JwtPayload) => Promise<any>;
declare const get_user_bookings: (user: JwtPayload) => Promise<any[]>;
declare const cancel_booking: (id: string, user: JwtPayload) => Promise<any>;
export declare const booking_service: {
    create_booking: typeof create_booking;
    get_user_bookings: typeof get_user_bookings;
    cancel_booking: typeof cancel_booking;
};
export {};
//# sourceMappingURL=booking.service.d.ts.map