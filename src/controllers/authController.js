import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { createUser, findUserByEmail } from '../models/userModel.js'

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        // Check if user already exists
        const existingUser = await findUserByEmail(email)
        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered' })
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // Save user to database
        const newUser = await createUser(name, email, hashedPassword)

        // Create JWT token
        const token = jwt.sign(
            { id: newUser.id, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({
            message: 'Account created successfully',
            token,
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        })

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Check if user exists
        const user = await findUserByEmail(email)
        if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' })
        }

        // Check if password is correct
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
        return res.status(400).json({ message: 'Invalid email or password' })
        }

        // Create JWT token
        const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
        )

        res.status(200).json({
        message: 'Login successful',
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
        })

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}