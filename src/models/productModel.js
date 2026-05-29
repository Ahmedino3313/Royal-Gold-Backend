import pool from '../config/db.js'

// Get all products
export const getAllProducts = async () => {
    const result = await pool.query(
        'SELECT * FROM products ORDER BY created_at DESC'
    )
    return result.rows
}

// Get a single product by id
export const getProductById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM products WHERE id = $1',
        [id]
    )
    return result.rows[0]
}

// Create a new product
export const createProduct = async (name, description, price, image_url, category, stock) => {
    const result = await pool.query(
        'INSERT INTO products (name, description, price, image_url, category, stock) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [name, description, price, image_url, category, stock]
    )
    return result.rows[0]
}

// Update a product
export const updateProduct = async (id, name, description, price, image_url, category, stock) => {
    const result = await pool.query(
        'UPDATE products SET name=$1, description=$2, price=$3, image_url=$4, category=$5, stock=$6 WHERE id=$7 RETURNING *',
        [name, description, price, image_url, category, stock, id]
    )
    return result.rows[0]
}

// Delete a product
export const deleteProduct = async (id) => {
    await pool.query(
        'DELETE FROM products WHERE id = $1',
        [id]
    )
}