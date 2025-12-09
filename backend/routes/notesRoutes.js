import express from "express";
import {
  getNotes,
  addNote,
  updateNoteStatus,
  deleteNote,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getNotes);
router.post("/", addNote);
router.put("/:id", updateNoteStatus);
router.delete("/:id", deleteNote);

export default router;
