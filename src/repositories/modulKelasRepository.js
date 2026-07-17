import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.modul_kelas.findMany({
    orderBy: { urutan: 'asc' },
    include: {
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.modul_kelas.findUnique({
    where: { id },
    include: {
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const create = async ({ kelas_id, judul_modul, urutan }) => {
  return await prisma.modul_kelas.create({
    data: { kelas_id, judul_modul, urutan }
  })
}

export const update = async (id, { kelas_id, judul_modul, urutan }) => {
  return await prisma.modul_kelas.update({
    where: { id },
    data: { kelas_id, judul_modul, urutan }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.modul_kelas.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}