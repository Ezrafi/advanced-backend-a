import prisma from '../prismaClient.js'

export const findAll = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      nama: true,
      email: true,
      foto_profil: true,
      created_at: true,
      updated_at: true
    }
  })
}

export const findById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      nama: true,
      email: true,
      foto_profil: true,
      created_at: true,
      updated_at: true
    }
  })
}

export const create = async ({ nama, email, password }) => {
  return await prisma.user.create({
    data: { nama, email, password },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true,
      updated_at: true
    }
  })
}

export const update = async (id, { nama, email, password }) => {
  return await prisma.user.update({
    where: { id },
    data: { nama, email, password },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true,
      updated_at: true
    }
  }).catch(() => null)
}

export const destroy = async (id) => {
  return await prisma.user.delete({
    where: { id },
    select: { id: true }
  }).catch(() => null)
}

export const updateFoto = async (id, fotoPath) => {
  return await prisma.user.update({
    where: { id },
    data: { foto_profil: fotoPath },
    select: {
      id: true,
      nama: true,
      email: true,
      foto_profil: true,
      created_at: true,
      updated_at: true
    }
  }).catch(() => null)
}