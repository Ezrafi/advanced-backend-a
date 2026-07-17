import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.kelas_saya.findMany({
    include: {
      user: { select: { nama: true, email: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.kelas_saya.findUnique({
    where: { id },
    include: {
      user: { select: { nama: true, email: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const create = async ({ user_id, kelas_id, status_progress }) => {
  return await prisma.kelas_saya.create({
    data: { user_id, kelas_id, status_progress }
  })
}

export const update = async (id, { status_progress }) => {
  return await prisma.kelas_saya.update({
    where: { id },
    data: { status_progress }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.kelas_saya.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}