import prisma from '../prismaClient.js'

export const findByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email }
    // tidak pakai select — butuh password untuk bcrypt compare
  })
}

export const createUser = async ({ nama, email, hashedPassword }) => {
  return await prisma.user.create({
    data: {
      nama,
      email,
      password: hashedPassword
    },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  })
}