import db from "../config/db.js";


const TTE = {
  getAll: async () => {
    const [rows] = await db.query("SELECT * FROM tte");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM tte WHERE id = ?", [id]);
    return rows[0];
  },

  create: async (data) => {

    const tglTerbit = data.tgl_terbit || null;
    const tglExpired = data.tgl_expired || null;


    const [result] = await db.query(
  `INSERT INTO tte (nama, nip, jabatan, unit_kerja, tgl_terbit, tgl_expired, status)
   VALUES (?, ?, ?, ?, ?, ?, ?)`,
  [
    data.nama,
    data.nip,
    data.jabatan,
    data.unit_kerja,
    tglTerbit, // ✅ gunakan ini
    tglExpired, // ✅ gunakan ini
    data.status,
  ]
);

    return result.insertId;
  },

  update: async (id, data) => {
    await db.query(
      `UPDATE tte 
       SET nama=?, nip=?, jabatan=?, unit_kerja=?, tgl_terbit=?, tgl_expired=?, status=? 
       WHERE id=?`,
      [
        data.nama,
        data.nip,
        data.jabatan,
        data.unit_kerja,
        data.tgl_terbit,
        data.tgl_expired,
        data.status,
        id,
      ]
    );
  },

  delete: async (id) => {
    await db.query("DELETE FROM tte WHERE id = ?", [id]);
  },
};

export default TTE;
