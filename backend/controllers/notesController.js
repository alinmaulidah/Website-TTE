import pool from "../config/db.js";

export const getNotes = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM notes ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error getNotes:", err);
    res.status(500).json({ error: "Gagal mengambil data catatan" });
  }
};

export const addNote = async (req, res) => {
  const { user, email, type, description } = req.body;

  if (!user || !email || !type) {
    return res
      .status(400)
      .json({ error: "Field user, email, dan type wajib diisi" });
  }

  try {
    const query = `
      INSERT INTO notes (user, email, type, description, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, 'Belum Dikerjakan', NOW(), NOW())
    `;
    const [result] = await pool.query(query, [user, email, type, description || ""]);

    res.json({
      message: "Catatan berhasil ditambahkan",
      id: result.insertId,
    });
  } catch (err) {
    console.error("Error addNote:", err);
    res.status(500).json({ error: "Gagal menambah catatan" });
  }
};

export const updateNoteStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: "Status wajib diisi" });
  }

  try {
    const query = `
      UPDATE notes
      SET status = ?, updated_at = NOW()
      WHERE id = ?
    `;
    await pool.query(query, [status, id]);
    res.json({ message: "Status catatan berhasil diperbarui" });
  } catch (err) {
    console.error("Error updateNoteStatus:", err);
    res.status(500).json({ error: "Gagal memperbarui status catatan" });
  }
};

export const deleteNote = async (req, res) => {
  const { id } = req.params;

  try {
    const query = "DELETE FROM notes WHERE id = ?";
    await pool.query(query, [id]);
    res.json({ message: "Catatan berhasil dihapus" });
  } catch (err) {
    console.error("Error deleteNote:", err);
    res.status(500).json({ error: "Gagal menghapus catatan" });
  }
};
