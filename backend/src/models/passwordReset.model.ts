import mongoose from 'mongoose'

const passwordResetSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
    tokenVersion: {
      type: Number,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    usedAt: {
      type: Date,
      default: null,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

passwordResetSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
)

passwordResetSchema.index({ adminId: 1 })

export const PasswordReset = mongoose.model(
  'PasswordReset',
  passwordResetSchema
)
