import db from "../config/db.js"; // use your pool



export const purchaseBook = async (req,res)=>{
  const { book_id, quantity } = req.body;
  const user_id = req.user.id;
  await pool.query("INSERT INTO transactions (user_id,book_id,type,quantity) VALUES (?,?, 'purchase',?)",[user_id,book_id,quantity]);
  await pool.query("UPDATE books SET quantity=quantity+? WHERE id=?",[quantity,book_id]);
  res.json({message:"Book purchased"});
};



// Borrow Book
export const borrowBook = async (req, res) => {
  try {
    const user = req.user; // from authMiddleware
    if (user.role !== "client") {
      return res.status(403).json({ error: "Only clients can borrow books" });
    }

    const { book_id, quantity } = req.body;
    if (!book_id || !quantity) {
      return res.status(400).json({ error: "Missing book_id or quantity" });
    }

    // Check if book exists
    const [bookRows] = await db.query("SELECT * FROM books WHERE id = ?", [book_id]);
    if (bookRows.length === 0) return res.status(404).json({ error: "Book not found" });

    const book = bookRows[0];
    if (book.quantity < quantity) return res.status(400).json({ error: "Not enough stock" });

    // Reduce book quantity
    await db.query("UPDATE books SET quantity = quantity - ? WHERE id = ?", [quantity, book_id]);

    // Insert borrow transaction
    await db.query(
      "INSERT INTO transactions (user_id, book_id, type, quantity, penalty, date) VALUES (?, ?, 'borrow', ?, 0, NOW())",
      [user.id, book_id, quantity]
    );

    res.json({ message: "Book borrowed successfully" });
  } catch (err) {
    console.error("Borrow error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Return Book with penalty
export const returnBook = async (req, res) => {
  try {
    const user = req.user;
    if (user.role !== "client") {
      return res.status(403).json({ error: "Only clients can return books" });
    }

    const { book_id } = req.body;
    if (!book_id) return res.status(400).json({ error: "Missing book_id" });

    // Get the latest borrow transaction for this book
    const [borrowRows] = await db.query(
      "SELECT * FROM transactions WHERE user_id = ? AND book_id = ? AND type = 'borrow' ORDER BY date DESC LIMIT 1",
      [user.id, book_id]
    );
    if (borrowRows.length === 0) return res.status(400).json({ error: "No borrow record found" });

    const borrow = borrowRows[0];

    // Calculate penalty: 1 currency per day after 7 days
    const borrowDate = new Date(borrow.date);
    const today = new Date();
    const diffDays = Math.floor((today - borrowDate) / (1000 * 60 * 60 * 24));
    let penalty = 0;
    if (diffDays > 7) penalty = (diffDays - 7) * 1;

    // Update book quantity
    await db.query("UPDATE books SET quantity = quantity + ? WHERE id = ?", [borrow.quantity, book_id]);

    // Insert return transaction
    await db.query(
      "INSERT INTO transactions (user_id, book_id, type, quantity, penalty, date) VALUES (?, ?, 'return', ?, ?, NOW())",
      [user.id, book_id, borrow.quantity, penalty]
    );

    res.json({ message: "Book returned successfully", penalty });
  } catch (err) {
    console.error("Return error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
