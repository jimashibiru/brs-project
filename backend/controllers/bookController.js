import pool from "../config/db.js";

export const getBooks = async (req,res)=>{
  const [rows] = await pool.query("SELECT b.id,b.title,b.isbn,b.quantity,a.name as author FROM books b LEFT JOIN authors a ON b.author_id=a.id");
  res.json(rows);
};

export const createBook = async (req,res)=>{
  const { title, author_id, isbn, quantity } = req.body;
  await pool.query("INSERT INTO books (title,author_id,isbn,quantity) VALUES (?,?,?,?)",[title,author_id,isbn,quantity]);
  res.json({message:"Book added"});
};

export const updateBook = async (req,res)=>{
  const { id } = req.params;
  const { title, author_id, isbn, quantity } = req.body;
  await pool.query("UPDATE books SET title=?,author_id=?,isbn=?,quantity=? WHERE id=?",[title,author_id,isbn,quantity,id]);
  res.json({message:"Book updated"});
};

export const deleteBook = async (req,res)=>{
  const { id } = req.params;
  await pool.query("DELETE FROM books WHERE id=?",[id]);
  res.json({message:"Book deleted"});
};
