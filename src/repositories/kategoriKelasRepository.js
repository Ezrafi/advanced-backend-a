import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.kategori_kelas.findMany({
    orderBy: { id: 'asc' }
  })
}

export const findById = async (id) => {
  return await prisma.kategori_kelas.findUnique({
    where: { id }
  })
}

export const create = async ({ nama_kategori }) => {
  return await prisma.kategori_kelas.create({
    data: { nama_kategori }
  })
}

export const update = async (id, { nama_kategori }) => {
  return await prisma.kategori_kelas.update({
    where: { id },
    data: { nama_kategori }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.kategori_kelas.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}