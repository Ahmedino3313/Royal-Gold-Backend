import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../models/productModel.js'

// GET all products
export const getProducts = async (req, res) => {
    try {
        const products = await getAllProducts()
        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// GET single product
export const getProduct = async (req, res) => {
    try {
        const product = await getProductById(req.params.id)
        if (!product) {
        return res.status(404).json({ message: 'Product not found' })
        }
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// POST create product (admin only)
export const addProduct = async (req, res) => {
    try {
        const { name, description, price, image_url, category, stock } = req.body
        const product = await createProduct(name, description, price, image_url, category, stock)
        res.status(201).json({ message: 'Product created successfully', product })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// PUT update product (admin only)
export const editProduct = async (req, res) => {
    try {
        const { name, description, price, image_url, category, stock } = req.body
        const product = await updateProduct(
        req.params.id,
        name, description, price, image_url, category, stock
        )
        if (!product) {
        return res.status(404).json({ message: 'Product not found' })
        }
        res.status(200).json({ message: 'Product updated successfully', product })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// DELETE product (admin only)
export const removeProduct = async (req, res) => {
    try {
        const product = await getProductById(req.params.id)
        if (!product) {
        return res.status(404).json({ message: 'Product not found' })
        }
        await deleteProduct(req.params.id)
        res.status(200).json({ message: 'Product deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}