import TTE from "../models/tteModel.js";
import excelJS from "exceljs";
import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";

if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");


export const getAllTTE = async (req, res) => {
  try {
    const data = await TTE.getAll();
    res.json(data);
  } catch (err) {
    console.error("Error getAllTTE:", err);
    res.status(500).json({ message: "Gagal mengambil data" });
  }
};

export const createTTE = async (req, res) => {
  try {
    console.log("Data yang diterima dari frontend:", req.body);
    const { nama, nip } = req.body;
    if (!nama || !nip) {
      return res.status(400).json({ message: "Nama dan NIP wajib diisi" });
    }

    const id = await TTE.create(req.body);
    res.status(201).json({ message: "Data berhasil ditambahkan", id });
  } catch (err) {
    console.error("Error createTTE:", err);
    res.status(500).json({ message: "Gagal menambahkan data" });
  }
};


export const updateTTE = async (req, res) => {
  try {
    const { nama, nip } = req.body;
    if (!nama || !nip) {
      return res.status(400).json({ message: "Nama dan NIP wajib diisi" });
    }

    await TTE.update(req.params.id, req.body);
    res.json({ message: "Data berhasil diperbarui" });
  } catch (err) {
    console.error("Error updateTTE:", err);
    res.status(500).json({ message: "Gagal memperbarui data" });
  }
};


export const deleteTTE = async (req, res) => {
  try {
    await TTE.delete(req.params.id);
    res.json({ message: "Data berhasil dihapus" });
  } catch (err) {
    console.error("Error deleteTTE:", err);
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
      { header: "Status", key: "status", width: 12 },
    ];

    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.alignment = { horizontal: "center" };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF1F497D" },
      };
    });
    worksheet.autoFilter = "A1:H1";

    data.forEach((d, i) => {
      worksheet.addRow({ no: i + 1, ...d });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=Data.xlsx");

    await workbook.xlsx.write(res);
    res.end();
    console.log(`Berhasil ekspor ${data.length} data ke Excel`);
  } catch (err) {
    console.error("Error exportExcel:", err);
    res.status(500).json({ message: "Gagal mengekspor ke Excel" });
  }
};


export const exportPDF = async (req, res) => {
  try {
    const data = await TTE.getAll();

    const doc = new PDFDocument({ margin: 40, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=Data.pdf");
    doc.pipe(res);

    doc.font("Helvetica-Bold").fontSize(16).text("Laporan Data Sistem Tanda Tangan Elektronik Kabupaten Indramayu", { align: "center" });
    doc.moveDown(0.5);
    
    doc.moveDown(1);

    const tableTop = 120;
    const colWidths = [25, 80, 60, 70, 90, 60, 60, 50]; 
    const headers = [
      "No",
      "Nama",
      "NIP",
      "Jabatan",
      "Unit Kerja",
      "Tgl Terbit",
      "Tgl Expired",
      "Status",
    ];

    let x = 40;
    let y = tableTop;
    

    doc.font("Helvetica-Bold").fontSize(9);
    headers.forEach((header, i) => {
      doc
        .rect(x, y, colWidths[i], 22)
        .fillAndStroke("#f0f0f0", "#000")
        .fillColor("#000")
        .text(header, x + 2, y + 7, {
          width: colWidths[i] - 4,
          align: "center",
        });
      x += colWidths[i];
    });

    y += 22;

    doc.font("Helvetica").fontSize(9);

    data.forEach((item, index) => {
      x = 40;
      const rowHeight = 28; 

      const values = [
        index + 1,
        item.nama || "-",
        item.nip || "-",
        item.jabatan || "-",
        item.unit_kerja || "-",
        item.tgl_terbit
          ? new Date(item.tgl_terbit).toLocaleDateString("id-ID")
          : "-",
        item.tgl_expired
          ? new Date(item.tgl_expired).toLocaleDateString("id-ID")
          : "-",
        item.status || "-",
      ];

    
      values.forEach((val, i) => {
        doc.rect(x, y, colWidths[i], rowHeight).strokeColor("#000").stroke();
        doc
          .fillColor("#000")
          .text(val, x + 3, y + 8, {
            width: colWidths[i] - 6,
            align: i === 0 ? "center" : "left",
          });
        x += colWidths[i];
      });

      y += rowHeight;

      if (y > 750) {
        doc.addPage();
        y = 60;

        x = 40;
        doc.font("Helvetica-Bold").fontSize(9);
        headers.forEach((header, i) => {
          doc
            .rect(x, y, colWidths[i], 22)
            .fillAndStroke("#f0f0f0", "#000")
            .fillColor("#000")
            .text(header, x + 2, y + 7, {
              width: colWidths[i] - 4,
              align: "center",
            });
          x += colWidths[i];
        });
        y += 22;
        doc.font("Helvetica").fontSize(9);
      }
    });

    doc.end();
  } catch (err) {
    console.error("Gagal export PDF:", err);
    res.status(500).json({ message: "Gagal export PDF", error: err.message });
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

      if (nama && nip) {
        importedData.push({
          nama,
          nip,
          jabatan,
          unit_kerja,
          tgl_terbit,
          tgl_expired,
          status,
        });
      }
    });

    if (importedData.length === 0) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "File Excel kosong atau tidak valid" });
    }

    for (const item of importedData) {
      await TTE.create(item);
    }

    fs.unlink(req.file.path, (err) => {
      if (err) console.error("Gagal hapus file upload:", err);
    });

    console.log(`Berhasil impor ${importedData.length} data`);
    res.json({ message: `Berhasil impor ${importedData.length} data dari Excel` });
  } catch (err) {
    console.error("Error importExcel:", err);
    res.status(500).json({ message: "Gagal mengimpor data" });
  }
};
