import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "my-rekap-db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const CREATE_TTE_TABLE = `
  CREATE TABLE IF NOT EXISTS tte (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    nip VARCHAR(50) UNIQUE NOT NULL,
    jabatan VARCHAR(255),
    unit_kerja VARCHAR(255),
    tgl_terbit DATE,
    tgl_expired DATE,
    status VARCHAR(50) DEFAULT 'Aktif'
  );
`;


const CREATE_PROFILES_TABLE = `
  CREATE TABLE IF NOT EXISTS profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT UNIQUE NOT NULL,
    name VARCHAR(255),
    phone VARCHAR(50),
    nip VARCHAR(50),
    role VARCHAR(100),
    institution VARCHAR(255),
    address VARCHAR(255),
    profilePicture TEXT,
    signature TEXT,
    FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
  );
`;

const CREATE_TABLE_notes = `
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  type VARCHAR(100) NOT NULL,
  description TEXT,
  status ENUM('Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai') DEFAULT 'Belum Dikerjakan',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
`;

const CREATE_TABLE_pengaduan = `
CREATE TABLE IF NOT EXISTS pengaduan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    nikNip VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    kategori VARCHAR(50) NOT NULL,
    deskripsi TEXT NOT NULL,
    buktiFoto VARCHAR(255),
    nomorTiket VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'Diproses',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

const CREATE_TABLE_komentar = `
CREATE TABLE IF NOT EXISTS komentar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    isiKomentar TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

pool.getConnection()
  .then(async (connection) => {
    console.log("Terhubung ke MySQL (Connection Pool siap)");

    await connection.query(CREATE_TTE_TABLE);
    await connection.query(CREATE_PROFILES_TABLE);
    await connection.query(CREATE_TABLE_notes);
    await connection.query(CREATE_TABLE_pengaduan);
    console.log("Tabel siap digunakan");

    connection.release();
  })
  .catch((err) => {
    console.error("Gagal konek ke database:", err.message);
    process.exit(1);
  });

export default pool;
