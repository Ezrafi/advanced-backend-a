import jwt from 'jsonwebtoken'
import ApiError from '../utils/ApiError.js'

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) throw new ApiError(401, 'Token tidak ditemukan')

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    throw new ApiError(401, 'Token tidak valid atau sudah expired')
  }
}

export default authMiddleware
