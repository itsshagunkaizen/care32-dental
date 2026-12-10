import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

import { Admin } from '../models/admin.model.js'
import { Invitation } from '../models/invitation.model.js'

import {
  invitationTokenSchema,
  activateInvitationSchema,
} from '../validators/invitation.validator.js'

import {
  hashInvitationToken,
} from '../utils/invitationToken.js'

class ActivationError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
  }
}

export async function verifyInvitation(
  req: Request,
  res: Response
) {
  const result = invitationTokenSchema.safeParse(
    req.body?.token
  )

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid activation link.',
    })
    return
  }

  const tokenHash = hashInvitationToken(result.data)

  const invitation = await Invitation.findOne({
    tokenHash,
    status: 'pending',
    expiresAt: { $gt: new Date() },
  })

  if (!invitation) {
    res.status(410).json({
      success: false,
      message: 'This invitation is invalid, expired, revoked or already used.',
    })
    return
  }

  const existing = await Admin.exists({
    email: invitation.email,
  })

  if (existing) {
    res.status(409).json({
      success: false,
      message: 'An account already exists.',
    })
    return
  }

  res.status(200).json({
    success: true,
    data: {
      name: invitation.name,
      email: invitation.email,
      role: invitation.role,
      expiresAt: invitation.expiresAt,
    },
  })
}

export async function activateInvitation(
  req: Request,
  res: Response
) {
  const result = activateInvitationSchema.safeParse(
    req.body
  )

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid activation details or password.',
    })
    return
  }

  const { token, password } = result.data

  const tokenHash = hashInvitationToken(token)

  const available = await Invitation.exists({
    tokenHash,
    status: 'pending',
    expiresAt: { $gt: new Date() },
  })

  if (!available) {
    res.status(410).json({
      success: false,
      message: 'This invitation is invalid or no longer available.',
    })
    return
  }

  const passwordHash = await bcrypt.hash(password, 12)

  await Admin.init()
  await Invitation.init()

  const session = await mongoose.startSession()

  try {
    const account = await session.withTransaction(
      async () => {
        const invitation = await Invitation.findOneAndUpdate(
          {
            tokenHash,
            status: 'pending',
            expiresAt: { $gt: new Date() },
          },
          {
            $set: {
              status: 'accepted',
              acceptedAt: new Date(),
            },
          },
          {
            new: true,
            session,
          }
        )

        if (!invitation) {
          throw new ActivationError(
            410,
            'This invitation is no longer available.'
          )
        }

        const existing = await Admin.findOne({
          email: invitation.email,
        }).session(session)

        if (existing) {
          throw new ActivationError(
            409,
            'An account already exists.'
          )
        }

        const [admin] = await Admin.create(
          [
            {
              name: invitation.name,
              email: invitation.email,
              role: invitation.role,
              passwordHash,
              isActive: true,
              tokenVersion: 0,
            },
          ],
          { session }
        )

        return {
          id: admin.id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        }
      }
    )

    res.status(201).json({
      success: true,
      message: 'Your account has been activated successfully.',
      data: account,
    })
  } catch (error) {
    if (error instanceof ActivationError) {
      res.status(error.status).json({
        success: false,
        message: error.message,
      })
      return
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: 'An account already exists.',
      })
      return
    }

    throw error
  } finally {
    await session.endSession()
  }
}
