import * as userRepository from '../repositories/userRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async () => userRepository.findAll()

export const getById = async (id) => {
  const user = await userRepository.findById(id)
  if (!user) throw new ApiError(404, 'User tidak ditemukan')
  return user
}

export const create = async (data) => {
  if (!data.nama || !data.nama.trim()) throw new ApiError(400, 'Nama wajib diisi')
  if (!data.email || !data.email.trim()) throw new ApiError(400, 'Email wajib diisi')
  if (!data.password || !data.password.trim()) throw new ApiError(400, 'Password wajib diisi')
  return await userRepository.create({ nama: data.nama.trim(), email: data.email.trim(), password: data.password })
}

export const update = async (id, data) => {
  if (!data.nama || !data.nama.trim()) throw new ApiError(400, 'Nama wajib diisi')
  if (!data.email || !data.email.trim()) throw new ApiError(400, 'Email wajib diisi')
  const user = await userRepository.update(id, { nama: data.nama.trim(), email: data.email.trim(), password: data.password })
  if (!user) throw new ApiError(404, 'User tidak ditemukan')
  return user
}

export const destroy = async (id) => {
  const user = await userRepository.destroy(id)
  if (!user) throw new ApiError(404, 'User tidak ditemukan')
  return user
}

export const uploadFoto = async (id, file) => {
  // Cek file ada
  if (!file) throw new ApiError(400, 'File foto wajib diupload')

  // Cek user exist
  const user = await userRepository.findById(id)
  if (!user) throw new ApiError(404, 'User tidak ditemukan')

  // Simpan nama file ke DB (bukan full path, cukup nama filenya)
  const updated = await userRepository.updateFoto(id, file.filename)
  return updated
}
