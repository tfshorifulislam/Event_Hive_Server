import { Router } from "express";
import { authController } from "./auth.controller";
const router = Router()

// user registration;
router.post('/signup', authController.userRegistration);
//  user login ;
router.post('/login', authController.userLoginIntoApplication);

export const authRouter = router;