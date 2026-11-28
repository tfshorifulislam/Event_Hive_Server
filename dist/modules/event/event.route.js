import { Router } from "express";
import { event_controller } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";
const router = Router();
// create event;
router.post('/', auth(USER_ROLE.organizer), event_controller.create_event);
// Get All Events (With Optional Search Query)
router.get('/', event_controller.get_all_events);
// Get Single Event by ID
router.get('/:id', event_controller.get_single_event);
// update events;
router.patch("/:id", auth("organizer"), event_controller.update_event);
// delete event;
router.delete("/:id", auth("organizer"), event_controller.delete_event);
export const eventRouter = router;
//# sourceMappingURL=event.route.js.map