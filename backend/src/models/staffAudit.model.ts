import mongoose from 'mongoose'

const staffAuditSchema = new mongoose.Schema(
  {
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },

    targetAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },

    action: {
      type: String,
      enum: [
        'suspended',
        'restored',
        'sessions_revoked',
        'deleted',
      ],
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

staffAuditSchema.index({ createdAt: -1 })
staffAuditSchema.index({ targetAccount: 1, createdAt: -1 })

export const StaffAudit = mongoose.model(
  'StaffAudit',
  staffAuditSchema
)
