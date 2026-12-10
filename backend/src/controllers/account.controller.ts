import type { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { randomBytes, createHash } from 'node:crypto'
import { z } from 'zod'

import { Admin } from '../models/admin.model.js'
import { PasswordReset } from '../models/passwordReset.model.js'
import { env } from '../config/env.js'
import { authConfig } from '../config/auth.js'

const passwordSchema = z.string().min(12).refine(
  value => Buffer.byteLength(value, 'utf8') <= 72
)

const changeSchema = z.strictObject({
  currentPassword: z.string().min(1).max(72),
  newPassword: passwordSchema,
})

const resetSchema = z.strictObject({
  token: z.string().regex(/^[a-f0-9]{64}$/),
  password: passwordSchema,
})

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

function clearSession(res: Response) {
  res.clearCookie(authConfig.cookieName, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api',
  })
}

export async function changePassword(
  req: Request,
  res: Response
) {
  const parsed = changeSchema.safeParse(req.body)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid password details.',
    })
    return
  }

  const admin = await Admin.findById(
    res.locals.admin.id
  ).select('+passwordHash')

  if (
    !admin ||
    !admin.isActive ||
    !(await bcrypt.compare(
      parsed.data.currentPassword,
      admin.passwordHash
    ))
  ) {
    res.status(401).json({
      success: false,
      message: 'Current password is incorrect.',
    })
    return
  }

  if (await bcrypt.compare(
    parsed.data.newPassword,
    admin.passwordHash
  )) {
    res.status(400).json({
      success: false,
      message: 'Choose a different password.',
    })
    return
  }

  const passwordHash = await bcrypt.hash(
    parsed.data.newPassword,
    12
  )

  const result = await Admin.updateOne(
    {
      _id: admin._id,
      isActive: true,
      tokenVersion: admin.tokenVersion,
    },
    {
      $set: { passwordHash },
      $inc: { tokenVersion: 1 },
    }
  )

  if (!result.modifiedCount) {
    res.status(409).json({
      success: false,
      message: 'Account changed. Please sign in again.',
    })
    return
  }

  clearSession(res)

  res.json({
    success: true,
    message: 'Password changed. Please sign in again.',
  })
}

export async function createPasswordReset(
  req: Request,
  res: Response
) {
  const id = req.params.id

  if (
    typeof id !== 'string' ||
    !mongoose.isValidObjectId(id)
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid staff account.',
    })
    return
  }

  const target = await Admin.findOne({
    _id: id,
    role: { $in: ['doctor', 'receptionist'] },
    isActive: true,
    deletedAt: null,
  })

  if (!target) {
    res.status(404).json({
      success: false,
      message: 'Eligible staff account not found.',
    })
    return
  }

  const token = randomBytes(32).toString('hex')
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000)

  await PasswordReset.create({
    adminId: target._id,
    tokenHash: hashToken(token),
    tokenVersion: target.tokenVersion,
    createdBy: res.locals.admin.id,
    expiresAt,
  })

  const resetUrl = new URL(
    '/admin/reset-password',
    env.CLIENT_URL
  )

  resetUrl.hash = new URLSearchParams({ token }).toString()

  res.status(201).json({
    success: true,
    data: {
      name: target.name,
      email: target.email,
      resetUrl: resetUrl.toString(),
      expiresAt,
    },
  })
}

export async function revokePasswordResets(
  req: Request,
  res: Response
) {
  const id = req.params.id

  if (
    typeof id !== 'string' ||
    !mongoose.isValidObjectId(id)
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid staff account.',
    })
    return
  }

  const result = await PasswordReset.updateMany(
    {
      adminId: id,
      usedAt: null,
      revokedAt: null,
    },
    {
      $set: { revokedAt: new Date() },
    }
  )

  res.json({
    success: true,
    data: { revoked: result.modifiedCount },
  })
}

class ResetError extends Error {}

export async function completePasswordReset(
  req: Request,
  res: Response
) {
  const parsed = resetSchema.safeParse(req.body)

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid reset details.',
    })
    return
  }

  const tokenHash = hashToken(parsed.data.token)

  const validReset = await PasswordReset.exists({
    tokenHash,
    usedAt: null,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  })

  if (!validReset) {
    res.status(410).json({
      success: false,
      message: 'Reset link is invalid or expired.',
    })
    return
  }

  const passwordHash = await bcrypt.hash(
    parsed.data.password,
    12
  )

  const session = await mongoose.startSession()

  try {
    await session.withTransaction(async () => {
      const reset = await PasswordReset.findOneAndUpdate(
        {
          tokenHash,
          usedAt: null,
          revokedAt: null,
          expiresAt: { $gt: new Date() },
        },
        {
          $set: { usedAt: new Date() },
        },
        { session, new: true }
      )

      if (!reset) throw new ResetError()

      const result = await Admin.updateOne(
        {
          _id: reset.adminId,
          role: { $in: ['doctor', 'receptionist'] },
          isActive: true,
          deletedAt: null,
          tokenVersion: reset.tokenVersion,
        },
        {
          $set: { passwordHash },
          $inc: { tokenVersion: 1 },
        },
        { session }
      )

      if (!result.modifiedCount) throw new ResetError()

      await PasswordReset.updateMany(
        {
          adminId: reset.adminId,
          usedAt: null,
          revokedAt: null,
        },
        {
          $set: { revokedAt: new Date() },
        },
        { session }
      )
    })

    clearSession(res)

    res.json({
      success: true,
      message: 'Password reset successfully.',
    })
  } catch (error) {
    if (error instanceof ResetError) {
      res.status(410).json({
        success: false,
        message: 'Reset link is no longer valid.',
      })
      return
    }

    throw error
  } finally {
    await session.endSession()
  }
}
