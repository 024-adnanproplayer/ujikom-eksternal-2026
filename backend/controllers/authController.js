import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";

export const register = (req, res) => {
  const { name, email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hash, "user"], // default role
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Register gagal" });
      }
      res.json({ message: "Register success" });
    }
  );
};

export const login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, data) => {
      if (err) {
        return res.status(500).json({ message: "Server error" });
      }

      // INI YANG WAJIB
      if (data.length === 0) {
        return res.status(404).json({ message: "User tidak ditemukan" });
      }

      const user = data[0];

      const check = bcrypt.compareSync(password, user.password);
      if (!check) {
        return res.status(400).json({ message: "Password salah" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        "secret",
        { expiresIn: "1d" }
      );

      res.json({
        token,
        role: user.role,
      });
    }
  );
};
