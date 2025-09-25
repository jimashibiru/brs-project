import express from "express";
import { getBooks, createBook, updateBook, deleteBook } from "../controllers/bookController.js";
import { auth } from "../middlewares/authMiddleware.js";
import { role } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.use(auth, role("admin")); // Only admin access
router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
