import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.pretest.findMany({
    orderBy: { id: 'asc' },
    include: {
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.pretest.findUnique({
    where: { id },
    include: {
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const create = async ({ kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }) => {
  return await prisma.pretest.create({
    data: { kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }
  })
}

export const update = async (id, { kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }) => {
  return await prisma.pretest.update({
    where: { id },
    data: { kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.pretest.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}