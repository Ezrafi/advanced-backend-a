import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.order.findMany({
    orderBy: { tanggal_order: 'desc' },
    include: {
      user: { select: { nama: true, email: true } },
      order_detail: true
    }
  })
}

export const findById = async (id) => {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { nama: true, email: true } },
      order_detail: true,
      pembayaran: true
    }
  })
}

export const create = async ({ user_id, total_harga, status_order }) => {
  return await prisma.order.create({
    data: { user_id, total_harga, status_order }
  })
}

export const update = async (id, { total_harga, status_order }) => {
  return await prisma.order.update({
    where: { id },
    data: { total_harga, status_order }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.order.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}