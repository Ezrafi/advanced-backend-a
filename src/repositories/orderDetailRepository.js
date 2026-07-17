import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.order_detail.findMany({
    include: {
      order: { select: { status_order: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.order_detail.findUnique({
    where: { id },
    include: {
      order: { select: { status_order: true } },
      produk_kelas: { select: { judul: true } }
    }
  })
}

export const create = async ({ order_id, kelas_id, harga_satuan }) => {
  return await prisma.order_detail.create({
    data: { order_id, kelas_id, harga_satuan }
  })
}

export const update = async (id, { order_id, kelas_id, harga_satuan }) => {
  return await prisma.order_detail.update({
    where: { id },
    data: { order_id, kelas_id, harga_satuan }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.order_detail.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}