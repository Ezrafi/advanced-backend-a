import prisma from '../prismaClient.js'

export const findAll = async ({ search, kategori, sort, order }) => {
  return await prisma.produk_kelas.findMany({
    where: {
      ...(search && {
        judul: { contains: search, mode: 'insensitive' }
      }),
      ...(kategori && {
        kategori_id: Number(kategori)
      })
    },
    orderBy: {
      [sort && ['harga', 'judul', 'created_at'].includes(sort) ? sort : 'created_at']: order || 'desc'
    },
    include: {
      tutor: { select: { nama: true } },
      kategori_kelas: { select: { nama_kategori: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.produk_kelas.findUnique({
    where: { id },
    include: {
      tutor: { select: { nama: true } },
      kategori_kelas: { select: { nama_kategori: true } }
    }
  })
}

export const create = async ({ tutor_id, kategori_id, judul, deskripsi, harga, gambar }) => {
  return await prisma.produk_kelas.create({
    data: { tutor_id, kategori_id, judul, deskripsi, harga, gambar }
  })
}

export const update = async (id, { tutor_id, kategori_id, judul, deskripsi, harga, gambar }) => {
  return await prisma.produk_kelas.update({
    where: { id },
    data: { tutor_id, kategori_id, judul, deskripsi, harga, gambar }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.produk_kelas.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}