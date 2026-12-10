import mongoose from 'mongoose'

const statusHistorySchema = new mongoose.Schema(
  {
    from: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      required: true,
    },
    to: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      required: true,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    reason: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
  },
  { _id: false }
)

const appointmentSchema = new mongoose.Schema(
  {
    treatment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    patientName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },

    phone: {
      type: String,
      required: true,
      match: /^[6-9]\d{9}$/,
    },

    consent: {
      type: Boolean,
      required: true,
      validate: {
        validator: (value: boolean) => value === true,
        message: 'Patient consent is required.',
      },
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },

    confirmedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    cancellationReason: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },

    durationMinutes: {
      type: Number,
      enum: [15, 20, 30, 45, 60],
      default: null,
    },

    statusHistory: {
      type: [statusHistorySchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

appointmentSchema.index({ date: 1, status: 1 })
appointmentSchema.index({ createdAt: -1 })
appointmentSchema.index({ phone: 1 })

appointmentSchema.index(
  { date: 1, time: 1 },
  {
    unique: true,
    name: 'unique_confirmed_appointment_slot',
    partialFilterExpression: {
      status: 'confirmed',
    },
  }
)

export const Appointment = mongoose.model(
  'Appointment',
  appointmentSchema
)

