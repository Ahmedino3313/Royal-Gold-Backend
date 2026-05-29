import express from 'express'
import { getProducts, getProduct, addProduct, editProduct, removeProduct } from '../controllers/productController.js'
import authMiddleware from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'

const router = express.Router()

// Public routes - anyone can access
router.get('/', getProducts)
router.get('/:id', getProduct)

// Admin only routes - must be logged in and be an admin
router.post('/', authMiddleware, adminMiddleware, addProduct)
router.put('/:id', authMiddleware, adminMiddleware, editProduct)
router.delete('/:id', authMiddleware, adminMiddleware, removeProduct)

export default router