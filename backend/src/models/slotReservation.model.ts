import mongoose from 'mongoose'

const slotReservationSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
    },
    minute: {
      type: Number,
      required: true,
      min: 0,
      max: 1439,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

slotReservationSchema.index(
  { date: 1, minute: 1 },
  { unique: true }
)

export const SlotReservation = mongoose.model(
  'SlotReservation',
  slotReservationSchema
)
