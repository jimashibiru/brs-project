import pool from "../config/db.js";

export const getAuthors = async (req,res)=>{
  const [rows] = await pool.query("SELECT * FROM authors");
  res.json(rows);
};

export const createAuthor = async (req,res)=>{
  const { name } = req.body;
  await pool.query("INSERT INTO authors (name) VALUES (?)",[name]);
  res.json({message:"Author added"});
};

export const updateAuthor = async (req,res)=>{
  const { id } = req.params;
  const { name } = req.body;
  await pool.query("UPDATE authors SET name=? WHERE id=?",[name,id]);
  res.json({message:"Author updated"});
};

export const deleteAuthor = async (req,res)=>{
  const { id } = req.params;
  await pool.query("DELETE FROM authors WHERE id=?",[id]);
  res.json({message:"Author deleted"});
};
