import multer from 'multer'
import ApiError from '../utils/ApiError.js'

// Konfigurasi storage — tentuin nama file & folder tujuan
const storage = multer.diskStorage({
destination: (req, file, cb) => {
    cb(null, 'uploads/')           // folder tujuan di root project
},
filename: (req, file, cb) => {
    // Format nama file: timestamp-namaasli.ext
    // Contoh: 1720601234567-foto-profil.jpg
    const uniqueName = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`
    cb(null, uniqueName)
}
})

// Filter — hanya izinkan file gambar
const fileFilter = (req, file, cb) => {
const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)                 // izinkan file
} else {
    cb(new ApiError(400, 'Format file tidak didukung. Gunakan JPEG, PNG, atau WebP'), false)
}
}

// Export middleware multer dengan config lengkap
const upload = multer({
storage,
fileFilter,
limits: {
    fileSize: 2 * 1024 * 1024    // maksimal 2MB
}
})

export default upload