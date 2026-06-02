import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'

import pool from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

dotenv.config()

const app = express()

app.set('trust proxy', 1)

// Security middleware
app.use(helmet())
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://royal-gold-cakes.vercel.app'
    ],
    credentials: true,
}))
app.use(express.json())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, //15min
    max: 1000 // 1000 request in 15min
})
app.use(limiter)

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Royal Gold Cakes API is running' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

