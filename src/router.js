import { Router } from 'express'
import * as authController from './controllers/authController.js'
import authMiddleware from './middlewares/auth.js'
import upload from './middlewares/upload.js'



import * as kategoriKelasController from './controllers/kategoriKelasController.js'
import * as userController from './controllers/userController.js'
import * as tutorController from './controllers/tutorController.js'
import * as produkKelasController from './controllers/produkKelasController.js'
import * as modulKelasController from './controllers/modulKelasController.js'
import * as materialController from './controllers/materialController.js'
import * as pretestController from './controllers/pretestController.js'
import * as kelasSayaController from './controllers/kelasSayaController.js'
import * as orderController from './controllers/orderController.js'
import * as orderDetailController from './controllers/orderDetailController.js'
import * as pembayaranController from './controllers/pembayaranController.js'
import * as reviewController from './controllers/reviewController.js'

const router = Router()

// ==============================
// AUTH — public (tidak butuh token)
// ==============================
router.post('/auth/register', authController.register)
router.post('/auth/login', authController.login)

router.post('/api/auth/register', authController.register)
router.post('/api/auth/login', authController.login)
router.get('/api/users/me', authMiddleware, userController.getById)
// ==============================
// KATEGORI KELAS
// ==============================
router.get('/kategori-kelas', kategoriKelasController.getAll)
router.get('/kategori-kelas/:id', kategoriKelasController.getById)
router.post('/kategori-kelas', kategoriKelasController.create)
router.put('/kategori-kelas/:id', kategoriKelasController.update)
router.delete('/kategori-kelas/:id', kategoriKelasController.destroy)

// ==============================
// USER — semua protected
// ==============================
router.get('/users', authMiddleware, userController.getAll)
router.get('/users/:id', authMiddleware, userController.getById)
router.put('/users/:id', authMiddleware, userController.update)
router.delete('/users/:id', authMiddleware, userController.destroy)
// POST /users dihapus — gunakan /auth/register untuk buat user baru

// ==============================
// TUTOR
// ==============================
router.get('/tutors', tutorController.getAll)
router.get('/tutors/:id', tutorController.getById)
router.post('/tutors', tutorController.create)
router.put('/tutors/:id', tutorController.update)
router.delete('/tutors/:id', tutorController.destroy)

// ==============================
// PRODUK KELAS
// ==============================
router.get('/produk-kelas', produkKelasController.getAll)
router.get('/produk-kelas/:id', produkKelasController.getById)
router.post('/produk-kelas', produkKelasController.create)
router.put('/produk-kelas/:id', produkKelasController.update)
router.delete('/produk-kelas/:id', produkKelasController.destroy)

// ==============================
// MODUL KELAS
// ==============================
router.get('/modul-kelas', modulKelasController.getAll)
router.get('/modul-kelas/:id', modulKelasController.getById)
router.post('/modul-kelas', modulKelasController.create)
router.put('/modul-kelas/:id', modulKelasController.update)
router.delete('/modul-kelas/:id', modulKelasController.destroy)

// ==============================
// MATERIAL
// ==============================
router.get('/material', materialController.getAll)
router.get('/material/:id', materialController.getById)
router.post('/material', materialController.create)
router.put('/material/:id', materialController.update)
router.delete('/material/:id', materialController.destroy)

// ==============================
// PRETEST
// ==============================
router.get('/pretest', pretestController.getAll)
router.get('/pretest/:id', pretestController.getById)
router.post('/pretest', pretestController.create)
router.put('/pretest/:id', pretestController.update)
router.delete('/pretest/:id', pretestController.destroy)

// ==============================
// KELAS SAYA
// ==============================
router.get('/kelas-saya', authMiddleware, kelasSayaController.getAll)
router.get('/kelas-saya/:id', authMiddleware, kelasSayaController.getById)
router.post('/kelas-saya', authMiddleware, kelasSayaController.create)
router.put('/kelas-saya/:id', authMiddleware, kelasSayaController.update)
router.delete('/kelas-saya/:id', authMiddleware, kelasSayaController.destroy)

// ==============================
// ORDER
// ==============================
router.get('/orders', authMiddleware, orderController.getAll)
router.get('/orders/:id', authMiddleware, orderController.getById)
router.post('/orders', authMiddleware, orderController.create)
router.put('/orders/:id', authMiddleware, orderController.update)
router.delete('/orders/:id', authMiddleware, orderController.destroy)

// ==============================
// ORDER DETAIL
// ==============================
router.get('/order-detail', authMiddleware, orderDetailController.getAll)
router.get('/order-detail/:id', authMiddleware, orderDetailController.getById)
router.post('/order-detail', authMiddleware, orderDetailController.create)
router.put('/order-detail/:id', authMiddleware, orderDetailController.update)
router.delete('/order-detail/:id', authMiddleware, orderDetailController.destroy)

// ==============================
// PEMBAYARAN
// ==============================
router.get('/pembayaran', authMiddleware, pembayaranController.getAll)
router.get('/pembayaran/:id', authMiddleware, pembayaranController.getById)
router.post('/pembayaran', authMiddleware, pembayaranController.create)
router.put('/pembayaran/:id', authMiddleware, pembayaranController.update)
router.delete('/pembayaran/:id', authMiddleware, pembayaranController.destroy)

// ==============================
// REVIEW
// ==============================
router.get('/review', reviewController.getAll)
router.get('/review/:id', reviewController.getById)
router.post('/review', authMiddleware, reviewController.create)
router.put('/review/:id', authMiddleware, reviewController.update)
router.delete('/review/:id', authMiddleware, reviewController.destroy)

//
// ==============================
// UPLOAD FOTO PROFIL
// ==============================
router.patch('/api/users/:id/foto', authMiddleware, upload.single('foto'), userController.uploadFoto)
export default router