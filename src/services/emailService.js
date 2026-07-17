import nodemailer from 'nodemailer'

// Konfigurasi transporter — "pintu keluar" email
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  }
})

export const sendWelcomeEmail = async ({ nama, email }) => {
  const mailOptions = {
    from: `"Hariesok.id" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Selamat Datang di Hariesok.id! 🎉',
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4F46E5;">Halo, ${nama}! 👋</h2>
        <p>Selamat datang di <strong>Hariesok.id</strong> — platform belajar online terbaik!</p>
        <p>Akun kamu sudah berhasil dibuat. Sekarang kamu bisa:</p>
        <ul>
        <li>🎓 Browse ratusan kelas online</li>
        <li>📚 Belajar dari tutor berpengalaman</li>
        <li>📜 Dapatkan sertifikat setelah selesai</li>
        </ul>
        <a href="http://localhost:5173" 
        style="display: inline-block; background: #4F46E5; color: white; 
                padding: 12px 24px; border-radius: 8px; text-decoration: none;
                margin-top: 16px;">
        Mulai Belajar Sekarang
        </a>
        <p style="margin-top: 24px; color: #6B7280; font-size: 14px;">
        Salam,<br/>Tim Hariesok.id
        </p>
    </div>
    `
}

await transporter.sendMail(mailOptions)
}