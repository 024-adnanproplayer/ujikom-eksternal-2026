import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";

export const register = (req, res) => {
  const { name, email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hash],
    (err) => {
      console.log(err)
      if (err) return res.status(500).json(err);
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
      if (!data) return res.status(404).json("User not found");

      const check = bcrypt.compareSync(password, data[0].password);
      if (!check) return res.status(400).json("Wrong password");

      const token = jwt.sign({ id: data[0].id, role: data[0].role }, "secret");
      res.json({ token, user: data[0] });
    }
  );
};
