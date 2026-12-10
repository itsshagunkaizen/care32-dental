import app from './app.js'
import { env } from './config/env.js'
import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js'

async function startServer() {
  try {
    await connectDatabase()

    const host =
      env.NODE_ENV === 'production'
        ? '0.0.0.0'
        : '127.0.0.1'

    const server = app.listen(env.PORT, host, () => {
      console.log('')
      console.log('========================================')
      console.log('   CARE 32 DENTAL CLINIC BACKEND')
      console.log('========================================')
      console.log(`Environment : ${env.NODE_ENV}`)
      console.log(`Port        : ${env.PORT}`)
      console.log(`Server      : http://${host}:${env.PORT}`)
      console.log('Database    : MongoDB connected')
      console.log('========================================')
    })

    server.on('error', async (error) => {
      console.error('HTTP server failed:', error.message)
      await disconnectDatabase().catch(() => {})
      process.exit(1)
    })

    let shuttingDown = false

    function shutdown(signal: string) {
      if (shuttingDown) return
      shuttingDown = true

      console.log(`${signal} received. Shutting down...`)

      setTimeout(() => process.exit(1), 10000).unref()

      server.close(async () => {
        try {
          await disconnectDatabase()
          process.exit(0)
        } catch {
          process.exit(1)
        }
      })
    }

    process.once('SIGINT', () => shutdown('SIGINT'))
    process.once('SIGTERM', () => shutdown('SIGTERM'))

  } catch (error) {
    console.error(
      'Startup failed:',
      error instanceof Error ? error.name : 'Unknown error'
    )
    process.exit(1)
  }
}

void startServer()
