import express from "express";
import { 
    tambahKomentar,
    getKomentar,
    getKomentarById,
    updateKomentar,
    hapusKomentar
} from "../controllers/komentarController.js";

const router = express.Router();

router.post("/", tambahKomentar);          
router.get("/", getKomentar);              
router.get("/:id", getKomentarById);       
router.put("/:id", updateKomentar);        
router.delete("/:id", hapusKomentar);      

export default router;
