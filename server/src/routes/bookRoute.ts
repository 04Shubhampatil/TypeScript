import { Router } from "express";
import {
  getBook,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.ts";
import { isAuthenticated } from "../middleware/isAuthentication.ts";

const router = Router();

router.get("/get", isAuthenticated, getBook);
router.post("/add", isAuthenticated, addBook);
router.put("/update/:id", isAuthenticated, updateBook);
router.delete("/delete/:id", isAuthenticated, deleteBook);
router.get("/search", isAuthenticated, getBook);

export default router;
