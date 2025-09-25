import express from "express";
import { listBooks, borrowedBooks, newRegistered, clientList } from "../controllers/reportController.js";
import { auth } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(auth);
router.get("/books", listBooks);
router.get("/borrowed", borrowedBooks);
router.get("/new", newRegistered);
router.get("/clients", clientList);

export default router;
