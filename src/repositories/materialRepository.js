import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.material.findMany({
    orderBy: { urutan: 'asc' },
    include: {
      modul_kelas: { select: { judul_modul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.material.findUnique({
    where: { id },
    include: {
      modul_kelas: { select: { judul_modul: true } }
    }
  })
}

export const create = async ({ modul_id, tipe, judul, konten_url, urutan }) => {
  return await prisma.material.create({
    data: { modul_id, tipe, judul, konten_url, urutan }
  })
}

export const update = async (id, { modul_id, tipe, judul, konten_url, urutan }) => {
  return await prisma.material.update({
    where: { id },
    data: { modul_id, tipe, judul, konten_url, urutan }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.material.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}