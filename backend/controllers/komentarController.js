import db from "../config/db.js";

export const tambahKomentar = async (req, res) => {
    const { nama, email, isiKomentar } = req.body;

    if (!nama || !email || !isiKomentar) {
        return res.status(400).json({ message: "Semua kolom wajib diisi." });
    }

    try {
        await db.query(
            "INSERT INTO komentar (nama, email, isiKomentar) VALUES (?, ?, ?)",
            [nama, email, isiKomentar]
        );

        res.json({ message: "Komentar berhasil ditambahkan" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menambahkan komentar", error: error.message });
    }
};

export const getKomentar = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM komentar ORDER BY created_at DESC");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil komentar", error: error.message });
    }
};

export const getKomentarById = async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await db.query("SELECT * FROM komentar WHERE id = ?", [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: "Komentar tidak ditemukan" });
        }

        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil komentar", error: error.message });
    }
};

export const updateKomentar = async (req, res) => {
    const { id } = req.params;
    const { nama, email, isiKomentar } = req.body;

    try {
        const [result] = await db.query(
            "UPDATE komentar SET nama=?, email=?, isiKomentar=? WHERE id=?",
            [nama, email, isiKomentar, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Komentar tidak ditemukan" });
        }

        res.json({ message: "Komentar berhasil diperbarui" });
    } catch (error) {
        res.status(500).json({ message: "Gagal memperbarui komentar", error: error.message });
    }
};

export const hapusKomentar = async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.query("DELETE FROM komentar WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Komentar tidak ditemukan" });
        }

        res.json({ message: "Komentar berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus komentar", error: error.message });
    }
};
