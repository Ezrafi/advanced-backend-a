import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import router from './src/router.js'
import ApiError from './src/utils/ApiError.js'

const app = express()
app.disable('x-powered-by')
const PORT = Number(process.env.PORT) || 3000

const allowedOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : ['http://localhost:3000']
app.use(cors({ origin: allowedOrigins }))
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.use(router)

app.use((err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    })
  }

  console.error(err)
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
