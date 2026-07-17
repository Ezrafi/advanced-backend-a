import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.pembayaran.findMany({
    orderBy: { id: 'asc' },
    include: {
      order: { select: { total_harga: true, status_order: true } }
    }
  })
}

export const findById = async (id) => {
  return await prisma.pembayaran.findUnique({
    where: { id },
    include: {
      order: { select: { total_harga: true, status_order: true } }
    }
  })
}

export const create = async ({ order_id, metode_bayar, status_bayar, tanggal_bayar }) => {
  return await prisma.pembayaran.create({
    data: { order_id, metode_bayar, status_bayar, tanggal_bayar }
  })
}

export const update = async (id, { metode_bayar, status_bayar, tanggal_bayar }) => {
  return await prisma.pembayaran.update({
    where: { id },
    data: { metode_bayar, status_bayar, tanggal_bayar }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.pembayaran.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}