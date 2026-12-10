import type { Request, Response } from 'express'
import mongoose from 'mongoose'

import { Admin } from '../models/admin.model.js'
import { Invitation } from '../models/invitation.model.js'
import { env } from '../config/env.js'

import {
  createInvitationSchema,
} from '../validators/invitation.validator.js'

import {
  generateInvitationToken,
  hashInvitationToken,
  getInvitationExpiry,
} from '../utils/invitationToken.js'

export async function createInvitation(
  req: Request,
  res: Response
) {
  const result = createInvitationSchema.safeParse(req.body)

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: 'Invalid invitation details.',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  const {
    name,
    email,
    role,
    expiresInHours,
  } = result.data

  const existingAdmin = await Admin.exists({ email })

  if (existingAdmin) {
    res.status(409).json({
      success: false,
      message: 'An account with this identity already exists.',
    })
    return
  }

  const now = new Date()

  await Invitation.updateMany(
    {
      email,
      status: 'pending',
      expiresAt: { $lte: now },
    },
    {
      $set: {
        status: 'revoked',
        revokedAt: now,
      },
    }
  )

  const existingInvitation = await Invitation.exists({
    email,
    status: 'pending',
  })

  if (existingInvitation) {
    res.status(409).json({
      success: false,
      message: 'An active invitation already exists.',
    })
    return
  }

  const token = generateInvitationToken()
  const tokenHash = hashInvitationToken(token)
  const expiresAt = getInvitationExpiry(expiresInHours)

  try {
    const invitation = await Invitation.create({
      name,
      email,
      role,
      tokenHash,
      invitedBy: res.locals.admin.id,
      expiresAt,
      status: 'pending',
    })

    const activationUrl = new URL(
      '/admin/activate',
      env.CLIENT_URL
    )

    activationUrl.hash = new URLSearchParams({
      token,
    }).toString()

    res.status(201).json({
      success: true,
      message: 'Staff invitation created.',
      data: {
        id: invitation.id,
        name: invitation.name,
        email: invitation.email,
        role: invitation.role,
        expiresAt: invitation.expiresAt,
        activationUrl: activationUrl.toString(),
      },
    })
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: 'An invitation already exists.',
      })
      return
    }

    throw error
  }
}

export async function listInvitations(
  _req: Request,
  res: Response
) {
  const invitations = await Invitation.find()
    .select(
      'name email role status expiresAt createdAt acceptedAt revokedAt'
    )
    .sort({ createdAt: -1 })
    .limit(100)
    .lean()

  const now = Date.now()

  const data = invitations.map((invitation) => ({
    id: invitation._id.toString(),
    name: invitation.name,
    email: invitation.email,
    role: invitation.role,
    status:
      invitation.status === 'pending' &&
      invitation.expiresAt.getTime() <= now
        ? 'expired'
        : invitation.status,
    expiresAt: invitation.expiresAt,
    createdAt: invitation.createdAt,
    acceptedAt: invitation.acceptedAt,
    revokedAt: invitation.revokedAt,
  }))

  res.status(200).json({
    success: true,
    data,
  })
}

export async function revokeInvitation(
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
      message: 'Invalid invitation ID.',
    })
    return
  }

  const invitation = await Invitation.findOneAndUpdate(
    {
      _id: id,
      status: 'pending',
    },
    {
      $set: {
        status: 'revoked',
        revokedAt: new Date(),
      },
    },
    { new: true }
  )

  if (!invitation) {
    res.status(404).json({
      success: false,
      message: 'Pending invitation not found.',
    })
    return
  }

  res.status(200).json({
    success: true,
    message: 'Invitation revoked successfully.',
  })
}
