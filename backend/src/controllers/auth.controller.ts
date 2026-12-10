import type {
  Request,
  Response,
  NextFunction,
  CookieOptions,
} from 'express'

import bcrypt from 'bcryptjs'
import { Admin } from '../models/admin.model.js'
import { authConfig } from '../config/auth.js'
import { env } from '../config/env.js'
import { loginSchema } from '../validators/auth.validator.js'
import { createAdminToken } from '../utils/token.js'

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/api',
}

const dummyHash = bcrypt.hashSync('invalid-account-placeholder', 12)

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = loginSchema.safeParse(req.body)

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid login details',
      })
      return
    }

    const { email, password } = result.data

    const admin = await Admin.findOne({ email })
      .select('+passwordHash')

    const validPassword = await bcrypt.compare(
      password,
      admin?.passwordHash ?? dummyHash
    )

    if (!admin || !admin.isActive || !validPassword) {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
      return
    }

    const token = createAdminToken({
      adminId: admin.id,
      tokenVersion: admin.tokenVersion,
    })

    admin.lastLogin = new Date()
    await admin.save()

    res.cookie(authConfig.cookieName, token, {
      ...cookieOptions,
      maxAge: authConfig.sessionDuration,
    })

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    next(error)
  }
}

export async function logout(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await Admin.updateOne(
      { _id: res.locals.admin.id },
      { $inc: { tokenVersion: 1 } }
    )

    res.clearCookie(authConfig.cookieName, cookieOptions)

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    })
  } catch (error) {
    next(error)
  }
}

export function getCurrentAdmin(
  _req: Request,
  res: Response
) {
  res.status(200).json({
    success: true,
    data: res.locals.admin,
  })
}
