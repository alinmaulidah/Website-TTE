// backend/utils/sendEmail.js
const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // 1. Buat Transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail', 
        auth: {
            user: process.env.EMAIL_USER, 
            pass: process.env.EMAIL_PASS, // Sandi Aplikasi (App Password)
        },
    });

    const mailOptions = {
        from: `Sistem Aplikasi Anda <${process.env.EMAIL_USER}>`,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
    };

    // 3. Kirim Email DENGAN ERROR HANDLING
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("Email berhasil dikirim! ID Pesan:", info.messageId);
    } catch (error) {
        // Logging error di sini SANGAT PENTING untuk debugging SMTP
        console.error("Gagal mengirim email (Nodemailer Error):", error);
        // Lempar error agar ditangkap oleh blok catch di auth.js
        throw new Error('Gagal terhubung ke server email atau kredensial salah.'); 
    }
};

module.exports = sendEmail;