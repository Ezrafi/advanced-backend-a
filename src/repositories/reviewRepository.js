import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.review.findMany({
    orderBy: { created_at: 'desc' },
    include: {
      user: { select: { nama: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.review.findUnique({
    where: { id },
    include: {
      user: { select: { nama: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const create = async ({ user_id, kelas_id, rating, komentar }) => {
  return await prisma.review.create({
    data: { user_id, kelas_id, rating, komentar }
  })
}

export const update = async (id, { rating, komentar }) => {
  return await prisma.review.update({
    where: { id },
    data: { rating, komentar }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.review.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}