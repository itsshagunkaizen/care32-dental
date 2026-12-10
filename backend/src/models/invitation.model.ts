import mongoose, { Schema } from 'mongoose'

const invitationSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },

    role: {
      type: String,
      enum: ['doctor', 'receptionist'],
      required: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },

    invitedBy: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },

    status: {
      type: String,
      enum: ['pending', 'accepted', 'revoked'],
      default: 'pending',
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    acceptedAt: {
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

invitationSchema.index({ email: 1, status: 1 })
invitationSchema.index({ createdAt: -1 })
invitationSchema.index(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: { status: 'pending' },
  }
)

export const Invitation = mongoose.model(
  'Invitation',
  invitationSchema
)
