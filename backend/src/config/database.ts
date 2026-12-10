import mongoose from 'mongoose'
import 'dotenv/config'

let connectionPromise: Promise<void> | null = null

export async function connectDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    return
  }

  if (connectionPromise) {
    return connectionPromise
  }

  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is missing')
  }

  connectionPromise = (async () => {
    await mongoose.connect(uri, {
      dbName: 'care32_dental',
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 60000,
    })

    console.log('MongoDB connected successfully')
  })()

  try {
    await connectionPromise
  } finally {
    connectionPromise = null
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect()
  connectionPromise = null
  console.log('MongoDB disconnected')
}
