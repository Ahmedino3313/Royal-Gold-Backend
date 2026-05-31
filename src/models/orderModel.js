import pool from '../config/db.js'

// Create a new order
export const createOrder = async (
    user_id,
    total_amount,
    customer_name,
    phone,
    address,
    city,
    notes,
    payment_reference,
    payment_status
    ) => {
    const result = await pool.query(
        `INSERT INTO orders 
        (user_id, total_amount, customer_name, phone, address, city, notes, payment_reference, payment_status) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
        RETURNING *`,
        [user_id, total_amount, customer_name, phone, address, city, notes, payment_reference, payment_status]
    )
    return result.rows[0]
}

// Add items to an order
export const createOrderItems = async (order_id, product_id, quantity, price) => {
    const result = await pool.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4) RETURNING *',
        [order_id, product_id, quantity, price]
    )
    return result.rows[0]
}

// Get all orders for a specific customer
export const getOrdersByUser = async (user_id) => {
    const result = await pool.query(
        `SELECT orders.*, json_agg(
        json_build_object(
            'product_id', order_items.product_id,
            'quantity', order_items.quantity,
            'price', order_items.price,
            'name', products.name,
            'image_url', products.image_url
        )
        ) AS items
        FROM orders
        JOIN order_items ON orders.id = order_items.order_id
        JOIN products ON order_items.product_id = products.id
        WHERE orders.user_id = $1
        GROUP BY orders.id
        ORDER BY orders.created_at DESC`,
        [user_id]
    )
    return result.rows
}

// Get all orders (admin)
export const getAllOrders = async () => {
    const result = await pool.query(
        `SELECT orders.*, users.name AS customer_name, users.email,
        json_agg(
        json_build_object(
            'product_id', order_items.product_id,
            'quantity', order_items.quantity,
            'price', order_items.price,
            'name', products.name,
            'image_url', products.image_url
        )
        ) AS items
        FROM orders
        JOIN users ON orders.user_id = users.id
        JOIN order_items ON orders.id = order_items.order_id
        JOIN products ON order_items.product_id = products.id
        GROUP BY orders.id, users.name, users.email
        ORDER BY orders.created_at DESC`
    )
    return result.rows
}

// Update order status (admin)
export const updateOrderStatus = async (id, status) => {
    const result = await pool.query(
        'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
    )
    return result.rows[0]
}