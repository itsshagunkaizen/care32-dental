import mongoose from 'mongoose'
import { createHash } from 'node:crypto'
import type { Store, Options } from 'express-rate-limit'

const rateLimitSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    hits: { type: Number, required: true },
    expiresAt: { type: Date, required: true },
  },
  {
    versionKey: false,
    collection: 'api_rate_limits',
  }
)

rateLimitSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
)

const RateLimitCounter = mongoose.model(
  'ApiRateLimit',
  rateLimitSchema
)

export class MongoRateLimitStore implements Store {
  localKeys = false
  private windowMs = 900000

  constructor(private readonly namespace: string) {}

  init(options: Options): void {
    this.windowMs = options.windowMs
  }

  private getKey(key: string): string {
    const bucket = Math.floor(Date.now() / this.windowMs)

    return createHash('sha256')
      .update(`${this.namespace}:${key}:${bucket}`)
      .digest('hex')
  }

  async increment(key: string) {
    const now = Date.now()
    const bucket = Math.floor(now / this.windowMs)

    const resetTime = new Date(
      (bucket + 1) * this.windowMs
    )

    const id = createHash('sha256')
      .update(`${this.namespace}:${key}:${bucket}`)
      .digest('hex')

    const update = {
      $inc: { hits: 1 },
      $setOnInsert: { expiresAt: resetTime },
    }

    let record

    try {
      record = await RateLimitCounter.findOneAndUpdate(
        { _id: id },
        update,
        { upsert: true, new: true }
      )
    } catch (error) {
      if ((error as { code?: number }).code !== 11000) {
        throw error
      }

      record = await RateLimitCounter.findOneAndUpdate(
        { _id: id },
        { $inc: { hits: 1 } },
        { new: true }
      )
    }

    if (!record) {
      throw new Error('Rate limit counter unavailable')
    }

    return {
      totalHits: record.hits,
      resetTime,
    }
  }

  async decrement(key: string): Promise<void> {
    await RateLimitCounter.updateOne(
      { _id: this.getKey(key), hits: { $gt: 0 } },
      { $inc: { hits: -1 } }
    )
  }

  async resetKey(key: string): Promise<void> {
    await RateLimitCounter.deleteOne({
      _id: this.getKey(key),
    })
  }
}

export async function initializeRateLimitStore() {
  await RateLimitCounter.createIndexes()
}
