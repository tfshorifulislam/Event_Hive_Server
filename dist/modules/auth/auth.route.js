import { Router } from "express";
import { auth_controller } from "./auth.controller";
const router = Router();
// user registration;
router.post('/signup', auth_controller.user_registration);
//  user login ;
router.post('/login', auth_controller.user_login_into_application);
export const authRouter = router;
//# sourceMappingURL=auth.route.js.map