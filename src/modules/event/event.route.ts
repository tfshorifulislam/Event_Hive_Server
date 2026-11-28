import { Router } from "express";
import { event_controller } from "./event.controller";


const router = Router();
// create event;
router.post('/', event_controller.create_event);

export const eventRouter = router;