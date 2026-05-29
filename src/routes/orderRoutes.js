import express from 'express'
import { placeOrder, getMyOrders, getOrders, updateStatus } from '../controllers/orderController.js'
import authMiddleware from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'

const router = express.Router()

// Customer routes - must be logged in
router.post('/', authMiddleware, placeOrder)
router.get('/my-orders', authMiddleware, getMyOrders)

// Admin routes - must be logged in and be admin
router.get('/', authMiddleware, adminMiddleware, getOrders)
router.put('/:id', authMiddleware, adminMiddleware, updateStatus)

export default router