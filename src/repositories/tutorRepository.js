import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.tutor.findMany({
    orderBy: { id: 'asc' }
  })
}

export const findById = async (id) => {
  return await prisma.tutor.findUnique({
    where: { id }
  })
}

export const create = async ({ nama, bio, foto }) => {
  return await prisma.tutor.create({
    data: { nama, bio, foto }
  })
}

export const update = async (id, { nama, bio, foto }) => {
  return await prisma.tutor.update({
    where: { id },
    data: { nama, bio, foto }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.tutor.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}