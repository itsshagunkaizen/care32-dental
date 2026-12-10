import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { Admin } from '../src/models/admin.model.js'

async function main() {
  const chunks: Buffer[] = []

  for await (const chunk of process.stdin) {
    chunks.push(Buffer.from(chunk))
  }

  const input = JSON.parse(
    Buffer.concat(chunks).toString('utf8')
  )

  const schema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z.string().min(12).refine(
      (value) => Buffer.byteLength(value, 'utf8') <= 72,
      'Password exceeds bcrypt limit'
    ),
  })

  const result = schema.safeParse(input)

  if (!result.success) {
    throw new Error('Invalid account details')
  }

  const { name, email, password } = result.data

  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('Database configuration missing')
  }

  await mongoose.connect(uri, {
    dbName: 'care32_dental',
    serverSelectionTimeoutMS: 10000,
  })

  await Admin.init()

  const existing = await Admin.findOne({ email })

  if (existing) {
    throw new Error('An account with this email already exists')
  }

  const passwordHash = await bcrypt.hash(password, 12)

  const admin = await Admin.create({
    name,
    email,
    passwordHash,
    role: 'doctor',
    isActive: true,
    tokenVersion: 0,
  })

  console.log('')
  console.log('ADMIN ACCOUNT CREATED SUCCESSFULLY')
  console.log('Name:', admin.name)
  console.log('Email:', admin.email)
  console.log('Role:', admin.role)
  console.log('Account ID:', admin.id)
}

try {
  await main()
} catch {
  console.error('Account creation failed. Check account details, duplicate email and database connection.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
