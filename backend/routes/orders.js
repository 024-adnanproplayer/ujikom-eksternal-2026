import express from "express";
import {
  createOrder,
  getUserOrders,
  approveOrder,
  getAllOrders
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/user/:id", getUserOrders);
router.post("/approve/:id", approveOrder);

export default router;
