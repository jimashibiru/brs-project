import express from "express";
import { getAuthors, createAuthor, updateAuthor, deleteAuthor } from "../controllers/authorController.js";
import { auth } from "../middlewares/authMiddleware.js";
import { role } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.use(auth, role("admin")); // Only admin access
router.get("/", getAuthors);
router.post("/", createAuthor);
router.put("/:id", updateAuthor);
router.delete("/:id", deleteAuthor);

export default router;
