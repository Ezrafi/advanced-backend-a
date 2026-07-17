import * as produkKelasRepository from '../repositories/produkKelasRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async (query) => {
  const { search, kategori, sort, order } = query

  // Validasi sort direction — hanya 'asc' atau 'desc' yang valid
  if (order && !['asc', 'desc'].includes(order.toLowerCase())) {
    throw new ApiError(400, 'Order harus asc atau desc')
  }

  return await produkKelasRepository.findAll({ search, kategori, sort, order: order?.toLowerCase() })
}

export const getById = async (id) => {
  const produk = await produkKelasRepository.findById(id)
  if (!produk) throw new ApiError(404, 'Produk kelas tidak ditemukan')
  return produk
}

export const create = async (data) => {
  if (!data.judul || !data.judul.trim()) throw new ApiError(400, 'Judul wajib diisi')
  if (!data.tutor_id) throw new ApiError(400, 'Tutor wajib dipilih')
  if (!data.kategori_id) throw new ApiError(400, 'Kategori wajib dipilih')
  return await produkKelasRepository.create({
    tutor_id: data.tutor_id,
    kategori_id: data.kategori_id,
    judul: data.judul.trim(),
    deskripsi: data.deskripsi,
    harga: data.harga || 0,
    gambar: data.gambar,
  })
}

export const update = async (id, data) => {
  if (!data.judul || !data.judul.trim()) throw new ApiError(400, 'Judul wajib diisi')
  const produk = await produkKelasRepository.update(id, {
    tutor_id: data.tutor_id,
    kategori_id: data.kategori_id,
    judul: data.judul.trim(),
    deskripsi: data.deskripsi,
    harga: data.harga,
    gambar: data.gambar,
  })
  if (!produk) throw new ApiError(404, 'Produk kelas tidak ditemukan')
  return produk
}

export const destroy = async (id) => {
  const produk = await produkKelasRepository.destroy(id)
  if (!produk) throw new ApiError(404, 'Produk kelas tidak ditemukan')
  return produk
}
