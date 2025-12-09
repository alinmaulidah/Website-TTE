import db from "../config/db.js";
import bcrypt from "bcryptjs";

export const updatePasswordAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;
    const [rows] = await db.query("SELECT * FROM admins WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Admin tidak ditemukan" });
    }
    const admin = rows[0];

    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Password lama salah" });
    }

    const hashedPassworrd = await bcrypt.hash(newPassword, 10);
    await db.query(
      "UPDATE admins SET password = ? WHERE id = ?", 
      [hashedPassworrd, id]
    );

    res.json({ message: "Password berhasil diperbarui" });

  } catch (err) {
    console.error("Error updatePasswordAdmin:", err);
    res.status(500).json({ success: false, message: "Gagal memperbarui password" });
  }
};



export const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM profiles WHERE admin_id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Profil admin tidak ditemukan" });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    console.error("Error getProfile:", err);
    res.status(500).json({ success: false, message: "Gagal memuat profil admin" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      email,
      phone,
      nip,
      role,
      institution,
      address,
      profilePicture,
      signature,
    } = req.body;

    const [check] = await db.query("SELECT * FROM profiles WHERE admin_id = ?", [id]);
    if (check.length === 0) {
      return res.status(404).json({ success: false, message: "Profil tidak ditemukan" });
    }

    await db.query(
      `UPDATE profiles 
       SET name=?, email=?, phone=?, nip=?, role=?, institution=?, address=?, profilePicture=?, signature=?, updated_at=NOW()
       WHERE admin_id=?`,
      [name, email, phone, nip, role, institution, address, profilePicture, signature, id]
    );

    res.status(200).json({ success: true, message: "Profil berhasil diperbarui" });
  } catch (err) {
    console.error("Error updateProfile:", err);
    res.status(500).json({ success: false, message: "Gagal memperbarui profil admin" });
  }
};
