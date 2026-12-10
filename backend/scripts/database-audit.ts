import { connectDatabase, disconnectDatabase } from '../src/config/database.js'
import { Appointment } from '../src/models/appointment.model.js'
import { Admin } from '../src/models/admin.model.js'
import { SlotReservation } from '../src/models/slotReservation.model.js'
import { Invitation } from '../src/models/invitation.model.js'

async function main() {
  await connectDatabase()

  try {
    const testAppointments = await Appointment.find({
      patientName: /^TEST\b/i
    }).select('_id status date time').lean()

    const testAccounts = await Admin.find({
      role: { $ne: 'admin' },
      email: {
        $in: [
          'testdoctor@care32.example',
          'testreception@care32.example'
        ]
      }
    }).select('_id name email role isActive').lean()

    const testInvitations = await Invitation.countDocuments({
      email: {
        $in: [
          'testdoctor@care32.example',
          'testreception@care32.example'
        ]
      }
    })

    const testReservations = await SlotReservation.countDocuments({
      appointmentId: {
        $in: testAppointments.map(item => item._id)
      }
    })

    console.log('\nCARE 32 DATABASE AUDIT\n')

    console.table(testAppointments.map(item => ({
      id: String(item._id),
      status: item.status,
      date: item.date,
      time: item.time
    })))

    console.table(testAccounts.map(item => ({
      id: String(item._id),
      name: item.name,
      role: item.role,
      active: item.isActive
    })))

    console.log('Test appointments:', testAppointments.length)
    console.log('Test staff accounts:', testAccounts.length)
    console.log('Test invitations:', testInvitations)
    console.log('Test slot reservations:', testReservations)

    console.log('\nAUDIT COMPLETE - NO RECORDS DELETED')

  } finally {
    await disconnectDatabase()
  }
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
