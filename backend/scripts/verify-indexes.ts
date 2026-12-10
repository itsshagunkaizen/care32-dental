import mongoose from 'mongoose'
import { connectDatabase } from '../src/config/database.js'

import { Appointment } from '../src/models/appointment.model.js'
import { SlotReservation } from '../src/models/slotReservation.model.js'
import { Schedule } from '../src/models/schedule.model.js'
import { Admin } from '../src/models/admin.model.js'
import { Invitation } from '../src/models/invitation.model.js'
import { PasswordReset } from '../src/models/passwordReset.model.js'

async function main() {
  try {
    await connectDatabase()

    await Appointment.createIndexes()
    await SlotReservation.createIndexes()
    await Schedule.createIndexes()
    await Admin.createIndexes()
    await Invitation.createIndexes()
    await PasswordReset.createIndexes()

    const indexes = await SlotReservation.collection.indexes()

    const atomicIndex = indexes.some(index =>
      index.unique === true &&
      index.key.date === 1 &&
      index.key.minute === 1 &&
      Object.keys(index.key).length === 2
    )

    if (!atomicIndex) {
      throw new Error('Critical slot reservation index missing.')
    }

    console.log('PASS: Critical database indexes verified.')
  } catch {
    console.error('FAIL: Database index verification failed.')
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

void main()
