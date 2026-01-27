import { db } from "../config/db.js";

export const getCars = (req, res) => {
  db.query("SELECT * FROM cars", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const createCar = (req, res) => {
  const { name, price } = req.body;
  db.query(
    "INSERT INTO cars (name, price) VALUES (?, ?)",
    [name, price],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car added" });
    }
  );
};

export const updateCar = (req, res) => {
  const { name, price } = req.body;
  db.query(
    "UPDATE cars SET name=?, price=? WHERE id=?",
    [name, price, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car updated" });
    }
  );
};

export const deleteCar = (req, res) => {
  db.query(
    "DELETE FROM cars WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car deleted" });
    }
  );
};
