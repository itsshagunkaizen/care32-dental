import serverless from 'serverless-http'
import app from './app.js'
import { connectDatabase } from './config/database.js'

const expressHandler = serverless(app)

export const handler: typeof expressHandler = async (
  event,
  context
) => {
  try {
    await connectDatabase()
  } catch {
    console.error('Database connection unavailable')

    return {
      statusCode: 503,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
      body: JSON.stringify({
        success: false,
        message: 'Service temporarily unavailable.',
      }),
    }
  }

  return expressHandler(event, context)
}
