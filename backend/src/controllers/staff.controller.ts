import type { Request, Response } from 'express'
import mongoose from 'mongoose'

import { Admin } from '../models/admin.model.js'
import { StaffAudit } from '../models/staffAudit.model.js'

type StaffAction =
  | 'suspended'
  | 'restored'
  | 'sessions_revoked'
  | 'deleted'

class StaffActionError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
  }
}

export async function listStaff(
  _req: Request,
  res: Response
) {
  const accounts = await Admin.find({
    deletedAt: null,
  })
    .select('name email role isActive lastLogin createdAt suspendedAt')
    .sort({ createdAt: -1 })
    .lean()

  res.status(200).json({
    success: true,
    data: accounts.map((account) => ({
      id: String(account._id),
      name: account.name,
      email: account.email,
      role: account.role,
      isActive: account.isActive,
      lastLogin: account.lastLogin,
      createdAt: account.createdAt,
      suspendedAt: account.suspendedAt,
    })),
  })
}

async function performAction(
  req: Request,
  res: Response,
  action: StaffAction
) {
  const id = req.params.id

  if (
    typeof id !== 'string' ||
    !mongoose.isValidObjectId(id)
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid account ID.',
    })
    return
  }

  const actorId = res.locals.admin.id

  if (actorId === id) {
    res.status(403).json({
      success: false,
      message: 'You cannot modify your own account using this action.',
    })
    return
  }

  await Admin.init()
  await StaffAudit.init()

  const session = await mongoose.startSession()

  try {
    await session.withTransaction(async () => {
      const account = await Admin.findOne({
        _id: id,
        deletedAt: null,
      }).session(session)

      if (!account) {
        throw new StaffActionError(
          404,
          'Staff account not found.'
        )
      }

      if (account.role === 'admin') {
        throw new StaffActionError(
          403,
          'Super Admin accounts are protected.'
        )
      }

      switch (action) {
        case 'suspended':
          account.isActive = false
          account.suspendedAt = new Date()
          break

        case 'restored':
          account.isActive = true
          account.suspendedAt = null
          break

        case 'sessions_revoked':
          break

        case 'deleted':
          account.isActive = false
          account.deletedAt = new Date()
          break
      }

      account.tokenVersion += 1

      await account.save({ session })

      await StaffAudit.create(
        [
          {
            performedBy: actorId,
            targetAccount: account._id,
            action,
          },
        ],
        { session }
      )
    })

    res.status(200).json({
      success: true,
      message: 'Staff account action completed successfully.',
    })
  } catch (error) {
    if (error instanceof StaffActionError) {
      res.status(error.status).json({
        success: false,
        message: error.message,
      })
      return
    }

    throw error
  } finally {
    await session.endSession()
  }
}

export async function suspendStaff(
  req: Request,
  res: Response
) {
  await performAction(req, res, 'suspended')
}

export async function restoreStaff(
  req: Request,
  res: Response
) {
  await performAction(req, res, 'restored')
}

export async function revokeStaffSessions(
  req: Request,
  res: Response
) {
  await performAction(req, res, 'sessions_revoked')
}

export async function deleteStaff(
  req: Request,
  res: Response
) {
  await performAction(req, res, 'deleted')
}

export async function listStaffAudit(
  _req: Request,
  res: Response
) {
  const records = await StaffAudit.find()
    .select('performedBy targetAccount action createdAt')
    .populate('performedBy', 'name email')
    .populate('targetAccount', 'name email')
    .sort({ createdAt: -1 })
    .limit(100)
    .lean()

  res.status(200).json({
    success: true,
    data: records,
  })
}
