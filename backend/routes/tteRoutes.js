import express from "express";
import multer from "multer";
import {
  getAllTTE,
  createTTE,
  updateTTE,
  deleteTTE,
  importExcel,
  exportExcel,
  exportPDF,
} from "../controllers/tteController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getAllTTE);
router.post("/", createTTE);
router.put("/:id", updateTTE);
router.delete("/:id", deleteTTE);

router.post("/import", upload.single("file"), importExcel);
router.get("/export/excel", exportExcel);
router.get("/export/pdf", exportPDF);

export default router;
