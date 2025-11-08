import express from 'express'
import {
  register,
  login,
  getProfile,
  updateProfile,
} from '../controllers/auth.controller.js'
import { protect } from '../middleware/auth.js'
import { body } from 'express-validator'
import { validate } from '../middleware/validate.js'

const router = express.Router()

// Validation rules
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
]

const loginValidation = [
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
]

router.post('/register', registerValidation, validate, register)
router.post('/login', loginValidation, validate, login)
router.get('/profile', protect, getProfile)
router.put('/profile', protect, updateProfile)

export default router

