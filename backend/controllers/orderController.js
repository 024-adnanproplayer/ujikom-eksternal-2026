import { db } from "../config/db.js";

export const getAllOrders = (req, res) => {
  db.query(
    `SELECT o.*, c.name 
     FROM orders o
     JOIN cars c ON o.car_id = c.id`,
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

// USER BUAT ORDER
export const createOrder = (req, res) => {
  const { user_id, car_id } = req.body;

  db.query(
    "INSERT INTO orders (user_id, car_id) VALUES (?, ?)",
    [user_id, car_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Order created" });
    }
  );
};

// USER LIHAT HISTORY
export const getUserOrders = (req, res) => {
  db.query(
    `SELECT o.*, c.name, c.price 
     FROM orders o
     JOIN cars c ON o.car_id = c.id
     WHERE o.user_id = ?`,
    [req.params.id],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

// ADMIN APPROVE PAYMENT
export const approveOrder = (req, res) => {
  db.query(
    "UPDATE orders SET payment_status='approved' WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Payment approved" });
    }
  );
};
