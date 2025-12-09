import express from "express";
import { getProfile, updateProfile, updatePasswordAdmin } from "../controllers/adminController.js";

const router = express.Router();

router.get("/profile/:id", getProfile);
router.put("/profile/:id", updateProfile);
router.put("/password/:id", updatePasswordAdmin);

export default router;
