import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { booking_controller } from "./booking.controller";
import { USER_ROLE } from "../../types";
const router = Router();
// booking create;
router.post("/", auth(USER_ROLE.attendee, USER_ROLE.organizer), booking_controller.create_booking);
// booking get;
router.get("/", auth(USER_ROLE.attendee, USER_ROLE.organizer), booking_controller.get_user_bookings);
// booking cancel done;
router.patch("/:id/cancel", auth(), booking_controller.cancel_booking);
export const bookings_router = router;
//# sourceMappingURL=booking.route.js.map