import TTE from "../models/tteModel.js";
import excelJS from "exceljs";
import PDFDocument from "pdfkit";
import fs from "fs";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import db from "../config/db.js";
import axios from "axios";

export const verifyRecaptcha = async (req, res, next) => {
  const { captcha } = req.body;
  if (!captcha) {
    return res.status(400).json({ message: "Captcha is required" });
  }

  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  try {
    const googleRes = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${captcha}`
    );
    if (!googleRes.data.success) {
      return res.status(400).json({ message: "Captcha verification failed" });
    }
    next();
  } catch (err) {
    console.error("Recaptcha verification error:", err);
    return res.status(500).json({ message: "Recaptcha verification error" });
  }
};  

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login request:", email);

    const [results] = await db.query("SELECT * FROM admins WHERE email = ?", [email]);

    if (results.length === 0) {
      return res.status(404).json({ message: "Admin tidak ditemukan" });
    }

    const admin = results[0];

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Password salah" });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login berhasil",
      token,
      adminId: admin.id,     
      name: admin.name || "", 
      email: admin.email      
    });
  } catch (err) {
    console.error("Error saat login:", err);
    res.status(500).json({ message: "Terjadi kesalahan saat login" });
  }
};


export const getAllTTE = async (req, res) => {
  try {
    const data = await TTE.getAll();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data" });
  }
};

export const createTTE = async (req, res) => {
  try {
    const id = await TTE.create(req.body);
    res.status(201).json({ message: "Data berhasil ditambahkan", id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menambahkan data" });
  }
};

export const updateTTE = async (req, res) => {
  try {
    await TTE.update(req.params.id, req.body);
    res.json({ message: "Data berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal memperbarui data" });
  }
};

export const deleteTTE = async (req, res) => {
  try {
    await TTE.delete(req.params.id);
    res.json({ message: "Data berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menghapus data" });
  }
};

export const exportExcel = async (req, res) => {
  try {
    const data = await TTE.getAll();
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet("Data TTE");

    worksheet.columns = [
      { header: "No", key: "no", width: 5 },
      { header: "Nama", key: "nama", width: 25 },
      { header: "NIP", key: "nip", width: 20 },
      { header: "Jabatan", key: "jabatan", width: 25 },
      { header: "Unit Kerja", key: "unit_kerja", width: 25 },
      { header: "Tgl Terbit", key: "tgl_terbit", width: 15 },
      { header: "Tgl Expired", key: "tgl_expired", width: 15 },
      { header: "Status", key: "status", width: 10 },
    ];

    data.forEach((d, i) => {
      worksheet.addRow({ no: i + 1, ...d });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=data_tte.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengekspor data ke Excel" });
  }
};

export const exportPDF = async (req, res) => {
  try {
    const data = await TTE.getAll();

    const doc = new PDFDocument({ margin: 30, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=data_tte.pdf");

    doc.pipe(res);

    doc.fontSize(18).text("Data Tanda Tangan Elektronik (TTE)", {
      align: "center",
    });
    doc.moveDown();

    doc.fontSize(12).text("No | Nama | NIP | Jabatan | Unit Kerja | Status");
    doc.moveDown(0.5);
    doc.moveTo(30, doc.y).lineTo(570, doc.y).stroke();

    data.forEach((item, i) => {
      doc
        .fontSize(10)
        .text(
          `${i + 1}. ${item.nama} | ${item.nip} | ${item.jabatan} | ${item.unit_kerja} | ${item.status}`
        );
    });

    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengekspor data ke PDF" });
  }
};

export const importExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File Excel belum diunggah" });
    }

    const workbook = new excelJS.Workbook();
    await workbook.xlsx.readFile(req.file.path);
    const worksheet = workbook.getWorksheet(1);

    const importedData = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; 
      const [
        no,
        nama,
        nip,
        jabatan,
        unit_kerja,
        tgl_terbit,
        tgl_expired,
        status,
      ] = row.values.slice(1);

      importedData.push({
        nama,
        nip,
        jabatan,
        unit_kerja,
        tgl_terbit,
        tgl_expired,
        status,
      });
    });

    for (const item of importedData) {
      await TTE.create(item);
    }

    res.json({
      message: `Berhasil impor ${importedData.length} data dari Excel`,
    });

    fs.unlinkSync(req.file.path);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengimpor data dari Excel" });
  }
};
