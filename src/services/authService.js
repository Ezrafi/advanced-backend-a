import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import * as authRepository from '../repositories/authRepository.js'
import ApiError from '../utils/ApiError.js'
import { sendWelcomeEmail } from './emailService.js'

export const register = async ({ nama, email, password }) => {
  if (!nama || !nama.trim()) throw new ApiError(400, 'Nama wajib diisi')
  if (!email || !email.trim()) throw new ApiError(400, 'Email wajib diisi')
  if (!password || password.length < 6) throw new ApiError(400, 'Password minimal 6 karakter')

  const existing = await authRepository.findByEmail(email.trim())
  if (existing) throw new ApiError(409, 'Email sudah terdaftar')

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await authRepository.createUser({
    nama: nama.trim(),
    email: email.trim(),
    hashedPassword
  })

  try {
    await sendWelcomeEmail({ nama: user.nama, email: user.email })
  } catch (emailError) {
    console.error('Gagal kirim email:', emailError.message)
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return { user, token }
}

export const login = async ({ email, password }) => {
  if (!email || !password) throw new ApiError(400, 'Email dan password wajib diisi')

  const user = await authRepository.findByEmail(email.trim())
  if (!user) throw new ApiError(401, 'Email atau password salah')

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) throw new ApiError(401, 'Email atau password salah')

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  const { password: _, ...userWithoutPassword } = user

  return { user: userWithoutPassword, token }
}
