import express from "express";
import pool from "../config/db.js";
import { auth } from "../middlewares/authMiddleware.js";
import { role } from "../middlewares/roleMiddleware.js";

const router = express.Router();
router.use(auth, role("admin")); // Only admin can view users

router.get("/", async (req,res)=>{
  const [rows] = await pool.query("SELECT id,username,role FROM users");
  res.json(rows);
});

export default router;
