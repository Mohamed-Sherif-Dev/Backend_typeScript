import { Router } from "express";
import { register , resend, verify, login, refresh, logout } from "./auth.controller";
import { protect } from "./auth.middleware";
 

const router = Router();

router.post("/register", register);
router.post("/verify-otp", verify);
router.post("/resend-otp", resend);
router.post("/login", login);
router.post("/refresh-token", refresh);
router.post("/logout",protect , logout)

export default router;