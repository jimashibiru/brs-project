import pool from "../config/db.js";

export const listBooks = async (req,res)=>{
  const [rows] = await pool.query("SELECT b.id,b.title,b.isbn,b.quantity,a.name as author FROM books b LEFT JOIN authors a ON b.author_id=a.id");
  res.json(rows);
};

export const borrowedBooks = async (req,res)=>{
  const [rows] = await pool.query("SELECT t.*,b.title,u.username FROM transactions t JOIN books b ON t.book_id=b.id JOIN users u ON t.user_id=u.id WHERE t.type='borrow'");
  res.json(rows);
};

export const newRegistered = async (req,res)=>{
  const [rows] = await pool.query("SELECT * FROM users ORDER BY created_at DESC LIMIT 10");
  res.json(rows);
};

export const clientList = async (req,res)=>{
  const [rows] = await pool.query("SELECT * FROM users WHERE role='client'");
  res.json(rows);
};
