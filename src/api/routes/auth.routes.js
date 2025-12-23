import express from "express";
import { register,login,logout } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { registerUserSchema } from "../schema/user.schema.js";

const router = express.Router();

router.post(
  "/register",
  validate(registerUserSchema),
  register
);
router.post("/login", login);
router.post("/logout", logout);

export default router;
export const authRoutes = router;