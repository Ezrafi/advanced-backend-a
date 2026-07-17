import * as userService from '../services/userService.js'

export const getAll = async (req, res, next) => {
  try {
    const data = await userService.getAll()
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const getById = async (req, res, next) => {
  try {
    const data = await userService.getById(Number(req.params.id))
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const create = async (req, res, next) => {
  try {
    const data = await userService.create(req.body)
    res.status(201).json({ success: true, data })
  } catch (err) { next(err) }
}

export const update = async (req, res, next) => {
  try {
    const data = await userService.update(Number(req.params.id), req.body)
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const destroy = async (req, res, next) => {
  try {
    await userService.destroy(Number(req.params.id))
    res.json({ success: true, message: 'Data berhasil dihapus' })
  } catch (err) { next(err) }
}

export const uploadFoto = async (req, res, next) => {
  try {
    const data = await userService.uploadFoto(Number(req.params.id), req.file)
    res.json({
      success: true,
      message: 'Foto profil berhasil diupload',
      data
    })
  } catch (err) { next(err) }
}
