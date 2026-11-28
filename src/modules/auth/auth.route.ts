import { Router } from "express";
import { auth_controller } from "./auth.controller";
import auth from "../../middleware/auth.middleware";
const router = Router()

// user registration;
router.post('/signup', auth_controller.user_registration);


//  user login ;
router.post('/login', auth, auth_controller.user_login_into_application);



export const authRouter = router;