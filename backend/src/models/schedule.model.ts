import mongoose from 'mongoose'

const shiftSchema = new mongoose.Schema(
  {
    start: { type: String, required: true },
    end: { type: String, required: true },
  },
  { _id: false }
)

const workingDaySchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: true,
      min: 0,
      max: 6,
    },
    enabled: {
      type: Boolean,
      default: false,
    },
    shifts: [shiftSchema],
  },
  { _id: false }
)

const blockedDateSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    reason: { type: String, default: '' },
  },
  { _id: false }
)

const scheduleSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'clinic',
      unique: true,
      immutable: true,
    },
    revision: {
      type: Number,
      default: 0,
      min: 0,
    },

    bookingEnabled: {
      type: Boolean,
      default: false,
    },
    slotDuration: {
      type: Number,
      default: 30,
      enum: [15, 20, 30, 45, 60],
    },
    advanceBookingDays: {
      type: Number,
      default: 30,
      min: 1,
      max: 90,
    },
    workingDays: [workingDaySchema],
    blockedDates: [blockedDateSchema],
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

export const Schedule = mongoose.model(
  'Schedule',
  scheduleSchema
)

