import express from "express";
import { purchaseBook, borrowBook, returnBook } from "../controllers/transactionController.js";
import { auth } from "../middlewares/authMiddleware.js";
import { role } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Admin purchase books
router.post("/purchase", auth, role("admin"), purchaseBook);

// Client borrow/return books
router.post("/borrow", auth, borrowBook);
router.get("/borrowed", auth, borrowBook); // for displaying borrowed books
router.post("/return", auth, returnBook);

export default router;
