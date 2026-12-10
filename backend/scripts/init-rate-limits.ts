import {
  connectDatabase,
  disconnectDatabase,
} from '../src/config/database.js'

import {
  initializeRateLimitStore,
} from '../src/services/rateLimitStore.js'

async function main() {
  try {
    await connectDatabase()
    await initializeRateLimitStore()
    console.log('PASS: Rate limit TTL index initialized')
  } finally {
    await disconnectDatabase()
  }
}

main().catch(() => {
  console.error('Rate limit initialization failed')
  process.exitCode = 1
})
