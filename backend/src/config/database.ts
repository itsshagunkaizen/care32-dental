import mongoose from 'mongoose'
import 'dotenv/config'

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is missing')
  }

  await mongoose.connect(uri, {
    dbName: 'care32_dental',
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
  })

  await mongoose.connection.db?.command({ ping: 1 })

  console.log('MongoDB connected successfully')
  console.log(`Database: ${mongoose.connection.name}`)
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect()
  console.log('MongoDB disconnected')
}
