import { Router } from "express";
import { event_controller } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";


const router = Router();
// create event;
router.post('/', auth(USER_ROLE.organizer) , event_controller.create_event);

export const eventRouter = router;