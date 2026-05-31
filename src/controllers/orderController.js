import { createOrder, createOrderItems, getOrdersByUser, getAllOrders, updateOrderStatus } from '../models/orderModel.js'
import { getProductById } from '../models/productModel.js'

// POST place an order
export const placeOrder = async (req, res) => {
    try {
        const user_id = req.user.id
        const {
            items,
            customer_name,
            phone,
            address,
            city,
            notes,
            payment_reference,
            payment_status,
        } = req.body

        if (!items || items.length === 0) {
        return res.status(400).json({ message: 'No items in order' })
        }

        if (!customer_name || !phone || !address || !city) {
        return res.status(400).json({ message: 'Delivery details are required' })
        }

        // Calculate total
        let total_amount = 0
        for (const item of items) {
        const product = await getProductById(item.product_id)
        if (!product) {
            return res.status(404).json({ message: `Product ${item.product_id} not found` })
        }
        total_amount += product.price * item.quantity
        }

        // Create order with all details
        const order = await createOrder(
            user_id,
            total_amount,
            customer_name,
            phone,
            address,
            city,
            notes,
            payment_reference,
            payment_status
        )

        // Save order items
        for (const item of items) {
        const product = await getProductById(item.product_id)
        await createOrderItems(order.id, item.product_id, item.quantity, product.price)
        }

        res.status(201).json({
        message: 'Order placed successfully',
        order,
        })

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// GET customer's own orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await getOrdersByUser(req.user.id)
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// GET all orders (admin)
export const getOrders = async (req, res) => {
    try {
        const orders = await getAllOrders()
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// PUT update order status (admin)
export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body
        const order = await updateOrderStatus(req.params.id, status)
        if (!order) {
        return res.status(404).json({ message: 'Order not found' })
        }
        res.status(200).json({ message: 'Order status updated', order })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}