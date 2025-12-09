import express from 'express';
import multer from 'multer';
import path from 'path'; 
import * as pengaduanController from '../controllers/pengaduanController.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, 
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error("Hanya file gambar JPG, JPEG, dan PNG yang diizinkan."));
    }
});


router.post(
    '/submit', 
    upload.single('buktiFoto'), 
    pengaduanController.submitPengaduan
);

router.get('/', pengaduanController.getAllPengaduan);
router.put('/:id', pengaduanController.updatePengaduanStatus);
router.delete('/:id', pengaduanController.deletePengaduan);
router.get('/status/:ticket', pengaduanController.getStatusByTicket);




export default router;