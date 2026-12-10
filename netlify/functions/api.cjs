const { isIP } = require('node:net');

let handlerPromise;

exports.handler = async (event, context) => {
  const headers = {};

  for (const [key, value] of Object.entries(event.headers || {})) {
    headers[key.toLowerCase()] = value;
  }

  const clientIP = headers['x-nf-client-connection-ip'];

  if (typeof clientIP !== 'string' || !isIP(clientIP.trim())) {
    return {
      statusCode: 503,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      },
      body: JSON.stringify({
        success: false,
        message: 'Client connection could not be verified.'
      })
    };
  }

  const ip = clientIP.trim();

  delete headers['forwarded'];
  delete headers['x-real-ip'];
  headers['x-forwarded-for'] = ip;

  if (!handlerPromise) {
    handlerPromise = import('../../backend/dist/serverless.js')
      .then(module => module.handler)
      .catch(error => {
        handlerPromise = undefined;
        throw error;
      });
  }

  const handler = await handlerPromise;

  const prefix = '/.netlify/functions/api';
  const originalPath = event.path || '/';

  const path = originalPath.startsWith(prefix)
    ? originalPath.slice(prefix.length)
    : originalPath;

  const normalizedPath =
    path === '/api' || path.startsWith('/api/')
      ? path
      : `/api${path.startsWith('/') ? path : `/${path}`}`;

  return handler({
    ...event,
    headers,
    path: normalizedPath,
    requestContext: {
      ...event.requestContext,
      identity: {
        ...event.requestContext?.identity,
        sourceIp: ip
      }
    }
  }, context);
};