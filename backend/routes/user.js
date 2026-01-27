import express from "express";
const router = express.Router();
import { getUser } from "../controllers/userController.js";
import verifyToken from "../middleware/token.js";

router.get("/", verifyToken, getUser)

export default router;