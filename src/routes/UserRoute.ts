import { Router } from "express";
import {
  login,
  registerUser,
  updateUser,
} from "../controllers/UserController.ts";
import { isAuthenticated } from "../middleware/isAuthentication.ts";

const router = Router();

router.post("/register", registerUser);
router.post("/login", login);
router.post("/update/:id",isAuthenticated, updateUser);

export default router;
