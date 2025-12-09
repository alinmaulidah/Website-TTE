import db from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import validator from 'validator';

const generateNomorTiket = () => {
    const datePart = dayjs().format('YYYYMMDD');
    const uniquePart = uuidv4().split('-')[0].toUpperCase();
    return `TICKET-${datePart}-${uniquePart}`;
};

export const submitPengaduan = async (req, res) => {
    const { nama, nikNip, email, kategori, deskripsi } = req.body;
    const buktiFoto = req.file ? req.file.filename : null;

    if (!nama || !nikNip || !email || !kategori || !deskripsi) {
        return res.status(400).json({ message: "Semua kolom wajib diisi." });
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Format email tidak valid." });
    }
    if (nama.length > 100) {
        return res.status(400).json({ message: "Nama terlalu panjang (maksimal 100 karakter)." });
    }

    if (deskripsi.length > 1000) {
        return res.status(400).json({ message: "Deskripsi terlalu panjang (maksimal 1000 karakter)." });
    }
    if (!validator.isNumeric(nikNip) || nikNip.length < 8 || nikNip.length > 20) {
        return res.status(400).json({ message: "NIK/NIP tidak valid." });
    }
    const allowedKategori = ["Teknis", "Validasi", "Layanan", "Lainnya"];
    if (!allowedKategori.includes(kategori)) {
        return res.status(400).json({ message: "Kategori tidak valid." });
    }

    const safeNama = validator.escape(nama);
    const safeDeskripsi = validator.escape(deskripsi);


    if (req.file) {
        const allowedMime = ["image/jpeg", "image/png", "image/jpg"];
        if (!allowedMime.includes(req.file.mimetype)) {
            return res.status(400).json({ message: "Format gambar tidak didukung." });
        }
    }

    const nomorTiket = generateNomorTiket();
    const statusAwal = "Diproses";

    try {
        const query = `
            INSERT INTO pengaduan 
            (nama, nikNip, email, kategori, deskripsi, buktiFoto, nomorTiket, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        await db.query(query, [
            safeNama,
            nikNip,
            email,
            kategori,
            safeDeskripsi,
            buktiFoto,
            nomorTiket,
            statusAwal
        ]);

        res.status(201).json({
            message: "Pengaduan berhasil dikirim.",
            nomorTiket,
            status: statusAwal,
            kategori
        });

    } catch (error) {
        console.error("Error submit pengaduan:", error.message);
        res.status(500).json({ message: "Gagal menyimpan pengaduan.", error: error.message });
    }
};


export const getAllPengaduan = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM pengaduan ORDER BY created_at DESC");

        const mapped = rows.map(row => ({
            id: row.id,
            user: validator.escape(row.nama), 
            nikNip: row.nikNip,
            email: row.email,
            type: row.kategori,
            description: validator.escape(row.deskripsi), 
            status: row.status,
            nomorTiket: row.nomorTiket,
            buktiFoto: row.buktiFoto ? `/uploads/${row.buktiFoto}` : null,
            createdAt: row.created_at,
            completedAt: row.status === "Selesai" ? row.created_at : null
        }));

        res.json(mapped);

    } catch (error) {
        console.error("Error fetch pengaduan:", error);
        res.status(500).json({ message: "Gagal mengambil data pengaduan." });
    }
};


export const getStatusByTicket = async (req, res) => {
    const { ticket } = req.params;

    if (!ticket.startsWith("TICKET-")) {
        return res.status(400).json({ message: "Format tiket tidak valid." });
    }

    try {
        const [rows] = await db.query(
            "SELECT * FROM pengaduan WHERE nomorTiket = ? LIMIT 1",
            [ticket]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Tiket tidak ditemukan" });
        }

        const row = rows[0];

        const mappedResult = {
            id: row.id,
            user: validator.escape(row.nama),
            nikNip: row.nikNip,
            email: row.email,
            nomorTiket: row.nomorTiket,
            kategori: row.kategori,
            deskripsi: validator.escape(row.deskripsi),
            status: row.status,
            buktiFoto: row.buktiFoto ? `/uploads/${row.buktiFoto}` : null,
            createdAt: row.created_at,
            completedAt: row.status === "Selesai" ? row.created_at : null
        };

        res.json(mappedResult);

    } catch (error) {
        console.error("Error getStatusByTicket:", error.message);
        res.status(500).json({ message: "Server error" });
    }
};

export const updatePengaduanStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: "Status wajib diisi." });
    }

    const validStatuses = ["Diproses", "Selesai", "Ditolak"];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Status tidak valid." });
    }

    if (!validator.isNumeric(id.toString())) {
        return res.status(400).json({ message: "ID tidak valid." });
    }

    try {
        const [result] = await db.query(
            "UPDATE pengaduan SET status = ? WHERE id = ?",
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Pengaduan tidak ditemukan." });
        }

        res.json({ message: "Status berhasil diperbarui.", status });

    } catch (error) {
        console.error("Error update status:", error.message);
        res.status(500).json({ message: "Gagal memperbarui status." });
    }
};


export const deletePengaduan = async (req, res) => {
    const { id } = req.params;

    if (!validator.isNumeric(id.toString())) {
        return res.status(400).json({ message: "ID tidak valid." });
    }

    try {
        const [rows] = await db.query("SELECT buktiFoto FROM pengaduan WHERE id = ?", [id]);
        const buktiFoto = rows.length > 0 ? rows[0].buktiFoto : null;

        const [result] = await db.query("DELETE FROM pengaduan WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Pengaduan tidak ditemukan." });
        }

        res.json({ message: "Pengaduan berhasil dihapus." });

    } catch (error) {
        console.error("Error delete:", error);
        res.status(500).json({ message: "Gagal menghapus pengaduan." });
    }
};
