import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import carRoutes from "./routes/cars.js";
import orderRoutes from "./routes/orders.js";
import userRoutes from "./routes/user.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/user", userRoutes)

app.listen(3001, () => {
  console.log("Backend running on http://localhost:3001");
});
