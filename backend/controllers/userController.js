import { db } from "../config/db.js";

export const getUser = (req, res) => {
    const {id} = req
    console.log(id)

    db.query("SELECT * FROM users WHERE id = ?", [id], (err, result) => {
         console.log(err)
         console.log(result)
      if (err) return res.status(500).json(err);
      res.json({ result });
    });
}