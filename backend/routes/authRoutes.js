import express from "express";
import { loginAdmin, verifyRecaptcha } from "../controllers/authController.js";

const router = express.Router();
router.post("/login", loginAdmin, verifyRecaptcha);

export default router;
